/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FlashBrowserStyle } from "resource:///modules/FlashBrowserStyle.sys.mjs";
import { FlashThemeColors } from "resource:///modules/FlashThemeColors.sys.mjs";

const lazy = {};

ChromeUtils.defineESModuleGetters(lazy, {
  AddonManager: "resource://gre/modules/AddonManager.sys.mjs",
  SearchService: "moz-src:///toolkit/components/search/SearchService.sys.mjs",
  FlashBlockerUtils: "resource:///modules/FlashBlockerUtils.sys.mjs",
});

const BLOCKER_PREF = "flash.blocker.enabled";
const BLOCKER_UI_PREF = "flash.blocker.ui.enabled";
const BLOCKER_DISMISSED_PREF = "flash.blocker.extensionDetectionDismissed";

// Lepton modes: 0/1 load the Flash chrome customisations, 2 turns them off.
const TREE_TABS_PREF = "browser.tabs.verticalTabs.tree.enabled";
const VERTICAL_TABS_PREF = "sidebar.verticalTabs";
const TABBAR_POSITION_PREF = "browser.tabs.toolbarposition";
const UIDENSITY_PREF = "browser.uidensity";

const UIDENSITY = {
  normal: 0,
  compact: 1,
  touch: 2,
};

// The tab strip positions the Settings tabs pane exposes. They only affect the
// horizontal strip, so vertical and tree layouts ignore the stored value.
const TAB_LOCATIONS = new Set([
  "topabove",
  "topbelow",
  "bottomabove",
  "bottombelow",
]);

function setStyle(style) {
  FlashBrowserStyle.setStyle(style);
}

function setThemeMode(mode) {
  FlashThemeColors.setMode(mode);
}

function setThemeColor(color) {
  FlashThemeColors.setColor(color);
}

function setLayout(layout) {
  switch (layout) {
    case "horizontal":
      Services.prefs.setBoolPref(TREE_TABS_PREF, false);
      Services.prefs.setBoolPref(VERTICAL_TABS_PREF, false);
      break;
    case "vertical":
      Services.prefs.setBoolPref(VERTICAL_TABS_PREF, true);
      Services.prefs.setBoolPref(TREE_TABS_PREF, false);
      break;
    case "tree":
      // The tree only renders in vertical mode, so turn both on together.
      Services.prefs.setBoolPref(VERTICAL_TABS_PREF, true);
      Services.prefs.setBoolPref(TREE_TABS_PREF, true);
      break;
  }
}

function setTabLocation(location) {
  if (!TAB_LOCATIONS.has(location)) {
    return;
  }
  Services.prefs.setStringPref(TABBAR_POSITION_PREF, location);
}

function setUiDensity(density) {
  if (!(density in UIDENSITY)) {
    return;
  }
  Services.prefs.setIntPref(UIDENSITY_PREF, UIDENSITY[density]);
}

function keepPrivacyDefaults() {
  Services.prefs.setBoolPref(BLOCKER_PREF, true);
}

// Both blocker choices count as answering the extension detection prompt, so
// the detector does not ask again through its own flow.
async function useBuiltInBlocker() {
  const addons = await lazy.AddonManager.getAddonsByTypes(["extension"]);
  for (const addon of addons) {
    if (lazy.FlashBlockerUtils.isEnabledAdblockAddon(addon)) {
      await addon.disable();
    }
  }
  Services.prefs.setBoolPref(BLOCKER_PREF, true);
  Services.prefs.setBoolPref(BLOCKER_UI_PREF, true);
  Services.prefs.setBoolPref(BLOCKER_DISMISSED_PREF, true);
}

function keepAdblockExtension() {
  Services.prefs.setBoolPref(BLOCKER_PREF, false);
  Services.prefs.setBoolPref(BLOCKER_DISMISSED_PREF, true);
}

async function setDefaultSearchQwant() {
  const engine = lazy.SearchService.getEngineById("qwant");
  if (!engine || engine.hidden) {
    return;
  }
  await lazy.SearchService.setDefault(
    engine,
    lazy.SearchService.CHANGE_REASON.CONFIG
  );
}

export const FlashOnboardingActions = {
  async handle(data = {}) {
    switch (data.action) {
      case "style":
        setStyle(data.value);
        break;
      case "theme-mode":
        setThemeMode(data.value);
        break;
      case "theme-color":
        setThemeColor(data.value);
        break;
      case "layout":
        setLayout(data.value);
        break;
      case "tab-location":
        setTabLocation(data.value);
        break;
      case "density":
        setUiDensity(data.value);
        break;
      case "privacy-defaults":
        keepPrivacyDefaults();
        break;
      case "blocker-builtin":
        await useBuiltInBlocker();
        break;
      case "blocker-keep":
        keepAdblockExtension();
        break;
      case "search-qwant":
        await setDefaultSearchQwant();
        break;
    }
  },

  setStyle,
  setThemeMode,
  setThemeColor,
  setLayout,
  setTabLocation,
  setUiDensity,
  keepPrivacyDefaults,
  useBuiltInBlocker,
  keepAdblockExtension,
  setDefaultSearchQwant,
};
