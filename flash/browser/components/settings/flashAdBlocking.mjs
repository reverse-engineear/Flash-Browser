/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/* global gSubDialog */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const lazy = {};
ChromeUtils.defineESModuleGetters(lazy, {
  AddonManager: "resource://gre/modules/AddonManager.sys.mjs",
  addonDisplayName: "resource:///modules/FlashBlockerUtils.sys.mjs",
  isEnabledAdblockAddon: "resource:///modules/FlashBlockerUtils.sys.mjs",
});

Preferences.addAll([
  { id: "flash.blocker.enabled", type: "bool" },
  { id: "flash.blocker.allowSearchPartnerAds", type: "bool" },
  { id: "flash.blocker.showBadge", type: "bool" },
]);

Preferences.addSetting({
  id: "flash-blocker-enabled",
  pref: "flash.blocker.enabled",
});

Preferences.addSetting({
  id: "flash-blocker-extension-notice",
  deps: ["flash-blocker-enabled"],
  _extensionName: "",
  setup(emitChange, deps) {
    const refresh = () => {
      lazy.AddonManager.getAddonsByTypes(["extension"]).then(
        addons => {
          const detected = addons.find(addon =>
            lazy.isEnabledAdblockAddon(addon)
          );
          const detectedName = detected
            ? lazy.addonDisplayName(detected) || ""
            : "";
          if (detectedName !== this._extensionName) {
            this._extensionName = detectedName;
            emitChange();
          }
        },
        () => {}
      );
    };
    refresh();
    deps["flash-blocker-enabled"].on("change", refresh);
    return () => deps["flash-blocker-enabled"].off("change", refresh);
  },
  visible(deps) {
    return !deps["flash-blocker-enabled"].value && !!this._extensionName;
  },
  getControlConfig(config) {
    return {
      ...config,
      l10nArgs: { extensionName: this._extensionName },
    };
  },
});

Preferences.addSetting({
  id: "flash-blocker-partner-ads",
  pref: "flash.blocker.allowSearchPartnerAds",
  deps: ["flash-blocker-enabled"],
  get: val => (val ? "allow" : "block"),
  set: val => val == "allow",
  disabled: deps => !deps["flash-blocker-enabled"].value,
});

Preferences.addSetting({
  id: "flash-blocker-show-badge",
  pref: "flash.blocker.showBadge",
  deps: ["flash-blocker-enabled"],
  disabled: deps => !deps["flash-blocker-enabled"].value,
});

Preferences.addSetting({ id: "flashBlockerListsBoxGroup" });

Preferences.addSetting({
  id: "flash-blocker-manage-lists",
  onUserClick(e) {
    e.preventDefault();
    gSubDialog.open(
      "chrome://browser/content/preferences/dialogs/flashBlockerFilterLists.xhtml"
    );
  },
});

Preferences.addSetting({
  id: "flash-blocker-custom-lists",
  onUserClick(e) {
    e.preventDefault();
    gSubDialog.open(
      "chrome://browser/content/preferences/dialogs/flashBlockerCustomFilterLists.xhtml"
    );
  },
});

Preferences.addSetting({
  id: "flash-blocker-my-filters",
  onUserClick(e) {
    e.preventDefault();
    gSubDialog.open(
      "chrome://browser/content/preferences/dialogs/flashBlockerCustomFilters.xhtml"
    );
  },
});

Preferences.addSetting({
  id: "flash-blocker-exceptions",
  onUserClick(e) {
    e.preventDefault();
    gSubDialog.open(
      "chrome://browser/content/preferences/dialogs/permissions.xhtml",
      undefined,
      {
        permissionType: "flash-blocker",
        disableETPVisible: true,
        prefilledHost: "",
        hideStatusColumn: true,
      }
    );
  },
});

SettingGroupManager.registerGroups({
  flashBlocker: {
    l10nId: "flash-blocker-group",
    supportPage: "flash-ad-blocking",
    headingLevel: 2,
    controlAttrs: { badge: "flash-exclusive" },
    items: [
      {
        id: "flash-blocker-enabled",
        l10nId: "flash-blocker-enabled-toggle",
        control: "moz-toggle",
        controlAttrs: {
          searchkeywords: "adblock adblocker ublock filter",
        },
      },
      {
        id: "flash-blocker-extension-notice",
        l10nId: "flash-blocker-extension-notice",
        control: "moz-message-bar",
        controlAttrs: {
          role: "status",
        },
      },
      {
        id: "flash-blocker-partner-ads",
        l10nId: "flash-blocker-partner-select",
        control: "moz-select",
        options: [
          {
            value: "allow",
            l10nId: "flash-blocker-dropdown-option-partner-exception",
          },
          {
            value: "block",
            l10nId: "flash-blocker-dropdown-option-block-everything",
          },
        ],
      },
      {
        id: "flash-blocker-show-badge",
        l10nId: "flash-blocker-show-badge-pref",
        control: "moz-checkbox",
      },
    ],
  },
  flashBlockerLists: {
    l10nId: "flash-blocker-lists-group",
    headingLevel: 2,
    items: [
      {
        id: "flashBlockerListsBoxGroup",
        control: "moz-box-group",
        items: [
          {
            id: "flash-blocker-manage-lists",
            l10nId: "flash-blocker-manage-lists-button",
            control: "moz-box-button",
            controlAttrs: {
              "search-l10n-ids":
                "flash-blocker-filter-lists-window.title,flash-blocker-filter-lists-description.value",
            },
          },
          {
            id: "flash-blocker-custom-lists",
            l10nId: "flash-blocker-custom-lists-button",
            control: "moz-box-button",
            controlAttrs: {
              "search-l10n-ids":
                "flash-blocker-custom-filter-lists-window.title,flash-blocker-custom-filter-lists-description",
            },
          },
          {
            id: "flash-blocker-my-filters",
            l10nId: "flash-blocker-my-filters-button",
            control: "moz-box-button",
            controlAttrs: {
              "search-l10n-ids":
                "flash-blocker-custom-filters-window.title,flash-blocker-custom-filters-description",
            },
          },
        ],
      },
    ],
  },
  flashBlockerExceptions: {
    l10nId: "flash-blocker-exceptions-group",
    headingLevel: 2,
    items: [
      {
        id: "flash-blocker-exceptions",
        l10nId: "flash-blocker-exceptions-button",
        control: "moz-box-button",
        controlAttrs: {
          "search-l10n-ids":
            "permissions-exceptions-flash-blocker-window2.title,permissions-exceptions-manage-flash-blocker-desc",
        },
      },
    ],
  },
});
