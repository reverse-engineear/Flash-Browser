/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const lazy = {};
ChromeUtils.defineESModuleGetters(lazy, {
  LiveBookmarks: "resource:///modules/LiveBookmarks.sys.mjs",
  PrivateBrowsingUtils: "resource://gre/modules/PrivateBrowsingUtils.sys.mjs",
  PrivateTab: "resource:///modules/PrivateTab.sys.mjs",
});

const MAX_OPML_BYTES = 2 * 1024 * 1024;
const innerWindowId = window.windowGlobalChild.innerWindowId;
let busy = false;
let feedback = null;

/** An expected preferences failure whose message is a localization ID. */
class FeedSettingsError extends Error {}

function isPrivate() {
  const context = window.browsingContext;
  const browser = context?.embedderElement;
  return (
    !browser ||
    context.usePrivateBrowsing ||
    lazy.PrivateBrowsingUtils.isBrowserPrivate(browser) ||
    lazy.PrivateTab.isPrivate(
      browser.documentGlobal.gBrowser.getTabForBrowser(browser)
    )
  );
}

function assertAllowed(action) {
  const context = window.browsingContext;
  if (
    window.closed ||
    context?.currentWindowGlobal?.innerWindowId !== innerWindowId
  ) {
    throw new FeedSettingsError("flash-feeds-error-unavailable");
  }
  if (action !== "export" && isPrivate()) {
    throw new FeedSettingsError("flash-feeds-private-notice");
  }
}

async function pickFile(action) {
  assertAllowed(action);
  const save = action === "export";
  const [title, filter, filename] = await document.l10n.formatValues([
    { id: `flash-feeds-${action}-picker-title` },
    { id: "flash-feeds-opml-file-filter" },
    { id: "flash-feeds-export-filename" },
  ]);
  assertAllowed(action);
  if (!title || !filter || (save && !filename)) {
    throw new FeedSettingsError("flash-feeds-error-unavailable");
  }
  const context = window.browsingContext;
  const browser = context.embedderElement;
  if (
    !context.isActive ||
    !context.canOpenModalPicker ||
    browser?.documentGlobal.gBrowser.selectedBrowser !== browser
  ) {
    throw new FeedSettingsError("flash-feeds-error-not-active");
  }
  const picker = Cc["@mozilla.org/filepicker;1"].createInstance(
    Ci.nsIFilePicker
  );
  picker.init(
    context,
    title,
    save ? Ci.nsIFilePicker.modeSave : Ci.nsIFilePicker.modeOpen
  );
  picker.appendFilter(filter, "*.opml;*.xml");
  if (save) {
    picker.defaultString = filename;
    picker.defaultExtension = "opml";
  }
  const result = await new Promise(resolve => picker.open(resolve));
  if (
    result !== Ci.nsIFilePicker.returnOK &&
    !(save && result === Ci.nsIFilePicker.returnReplace)
  ) {
    return null;
  }
  assertAllowed(action);
  return picker.file;
}

async function importOPML(file) {
  const info = await IOUtils.stat(file.path);
  assertAllowed("import");
  if (info.type !== "regular") {
    throw new FeedSettingsError("flash-feeds-error-invalid-opml");
  }
  if (info.size > MAX_OPML_BYTES) {
    throw new FeedSettingsError("flash-feeds-error-file-too-large");
  }
  const bytes = await IOUtils.read(file.path, { maxBytes: MAX_OPML_BYTES + 1 });
  assertAllowed("import");
  if (bytes.length > MAX_OPML_BYTES) {
    throw new FeedSettingsError("flash-feeds-error-file-too-large");
  }
  let xml;
  try {
    xml = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(xml)) {
      throw new Error("OPML must not declare entities");
    }
  } catch {
    throw new FeedSettingsError("flash-feeds-error-invalid-opml");
  }
  return lazy.LiveBookmarks.planOPML(xml);
}

async function confirmImport(plan) {
  const [title, message, importLabel] = await document.l10n.formatValues([
    { id: "flash-feeds-import-review-title" },
    {
      id: "flash-feeds-import-review-message",
      args: { newCount: plan.newCount, duplicateCount: plan.duplicateCount },
    },
    { id: "flash-feeds-import-review-confirm" },
  ]);
  assertAllowed("import");
  if (!title || !message || !importLabel) {
    throw new FeedSettingsError("flash-feeds-error-unavailable");
  }
  return (
    Services.prompt.confirmExBC(
      window.browsingContext,
      Services.prompt.MODAL_TYPE_CONTENT,
      title,
      message,
      (Services.prompt.BUTTON_TITLE_IS_STRING * Services.prompt.BUTTON_POS_0) |
        (Services.prompt.BUTTON_TITLE_CANCEL * Services.prompt.BUTTON_POS_1) |
        Services.prompt.BUTTON_POS_1_DEFAULT,
      importLabel,
      null,
      null,
      null,
      {}
    ) == 0
  );
}

async function runAction(action) {
  if (busy) {
    return;
  }
  busy = true;
  const previousFeedback = feedback;
  Preferences.getSetting("flash-feeds-state").onChange();
  try {
    assertAllowed(action);
    const file = await pickFile(action);
    if (!file) {
      return;
    }
    assertAllowed(action);
    feedback = {
      l10nId: "flash-feeds-status-working",
      type: "info",
    };
    Preferences.getSetting("flash-feeds-state").onChange();
    await lazy.LiveBookmarks.init();
    assertAllowed(action);
    let count;
    if (action === "import") {
      const plan = await importOPML(file);
      if (!(await confirmImport(plan))) {
        feedback = previousFeedback;
        return;
      }
      assertAllowed("import");
      count = await lazy.LiveBookmarks.importOPML(plan);
    } else {
      const xml = await lazy.LiveBookmarks.exportOPML();
      assertAllowed("export");
      await IOUtils.writeUTF8(file.path, xml);
    }
    feedback = {
      l10nId: `flash-feeds-status-${action}`,
      l10nArgs: action === "import" ? { count } : undefined,
      type: "success",
    };
  } catch (error) {
    let l10nId;
    let l10nArgs;
    if (error instanceof FeedSettingsError) {
      l10nId = error.message;
    } else if (error?.code == "OPML_PLAN_CHANGED") {
      l10nId = "flash-feeds-error-import-changed";
    } else if (
      error?.code == "SUBSCRIPTION_LIMIT" &&
      Number.isInteger(error.limit) &&
      error.limit > 0
    ) {
      l10nId = "flash-feeds-error-subscription-limit";
      l10nArgs = { limit: error.limit };
    } else {
      console.error("Feed settings operation failed", error);
      const message =
        typeof error?.message == "string" ? error.message.trim() : "";
      l10nId = `flash-feeds-error-${action}`;
      if (message) {
        l10nId += "-details";
        l10nArgs = { message };
      }
    }
    feedback = { l10nId, l10nArgs, type: "error" };
  } finally {
    busy = false;
    Preferences.getSetting("flash-feeds-state").onChange();
  }
}

Preferences.addAll([
  { id: "browser.feeds.discovery.enabled", type: "bool" },
  { id: "browser.feeds.menu.enabled", type: "bool" },
  { id: "browser.feeds.preview.enabled", type: "bool" },
  { id: "browser.feeds.articleOpening", type: "string" },
  { id: "browser.feeds.loadImages", type: "bool" },
]);

Preferences.addSetting({
  id: "flash-feeds-discovery",
  pref: "browser.feeds.discovery.enabled",
});
Preferences.addSetting({
  id: "flash-feeds-menu",
  pref: "browser.feeds.menu.enabled",
});
Preferences.addSetting({
  id: "flash-feeds-preview",
  pref: "browser.feeds.preview.enabled",
});
Preferences.addSetting({
  id: "flash-feeds-article-opening",
  pref: "browser.feeds.articleOpening",
});
Preferences.addSetting({
  id: "flash-feeds-load-images",
  pref: "browser.feeds.loadImages",
});
Preferences.addSetting({ id: "flash-feeds-open" });
Preferences.addSetting({ id: "flash-feeds-state", get: () => busy });
Preferences.addSetting({
  id: "flash-feeds-private-notice",
  visible: isPrivate,
});

for (const action of ["import", "export"]) {
  Preferences.addSetting({
    id: `flash-feeds-${action}`,
    deps: ["flash-feeds-state"],
    disabled: () => busy || (action !== "export" && isPrivate()),
    onUserClick: () => runAction(action),
  });
}

Preferences.addSetting({
  id: "flash-feeds-opml-status",
  deps: ["flash-feeds-state"],
  visible: () => !!feedback,
  getControlConfig(config) {
    return {
      ...config,
      l10nId: feedback?.l10nId,
      l10nArgs: feedback?.l10nArgs ?? {},
      controlAttrs: {
        role: "status",
        "aria-atomic": "true",
        type: feedback?.type || "info",
      },
    };
  },
});

SettingGroupManager.registerGroups({
  flashFeeds: {
    l10nId: "flash-feeds-group",
    headingLevel: 2,
    items: [
      {
        id: "flash-feeds-discovery",
        l10nId: "flash-feeds-discovery-toggle",
        control: "moz-toggle",
      },
      {
        id: "flash-feeds-menu",
        l10nId: "flash-feeds-menu-toggle",
        control: "moz-toggle",
      },
      {
        id: "flash-feeds-preview",
        l10nId: "flash-feeds-preview-toggle",
        control: "moz-toggle",
      },
      {
        id: "flash-feeds-private-notice",
        l10nId: "flash-feeds-private-notice",
        control: "moz-message-bar",
        controlAttrs: { role: "status" },
      },
      {
        id: "flash-feeds-open",
        l10nId: "flash-feeds-open-link",
        control: "moz-box-link",
        controlAttrs: {
          href: "about:feeds",
        },
      },
    ],
  },
  flashFeedsSubscribe: {
    l10nId: "flash-feeds-reading-group",
    headingLevel: 2,
    items: [
      {
        id: "flash-feeds-article-opening",
        l10nId: "flash-feeds-article-opening",
        control: "moz-radio-group",
        options: [
          { value: "reader", l10nId: "flash-feeds-opening-reader" },
          { value: "original", l10nId: "flash-feeds-opening-original" },
          {
            value: "original-tab",
            l10nId: "flash-feeds-opening-original-tab",
          },
          {
            value: "original-window",
            l10nId: "flash-feeds-opening-original-window",
          },
        ],
      },
      {
        id: "flash-feeds-load-images",
        l10nId: "flash-feeds-load-images-toggle",
        control: "moz-toggle",
      },
    ],
  },
  flashFeedsOPML: {
    l10nId: "flash-feeds-opml-group",
    headingLevel: 2,
    items: [
      {
        id: "flash-feeds-import",
        l10nId: "flash-feeds-import-button",
        control: "moz-button",
      },
      {
        id: "flash-feeds-export",
        l10nId: "flash-feeds-export-button",
        control: "moz-button",
      },
      {
        id: "flash-feeds-opml-status",
        control: "moz-message-bar",
      },
    ],
  },
});
