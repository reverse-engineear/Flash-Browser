/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { ADDRESS_BAR_APPEARANCE_ITEMS } from "chrome://browser/content/flash/settings/flashAppearanceOptions.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const CLICK_SELECTS_ALL_PREF = "browser.urlbar.clickSelectsAll";
const DOUBLE_CLICK_SELECTS_ALL_PREF = "browser.urlbar.doubleClickSelectsAll";
const SUGGESTIONS_PROXY_PREF = "flash.search.suggestions.useProxy";
const DISABLE_AI_PREF = "flash.search.disableAIFeatures";

const SUGGEST_GROUP_ID = "firefoxSuggest";
const SUGGEST_HEADER_ID = "locationBarGroupHeader";
const DEFAULT_ENGINE_GROUP_ID = "defaultEngine";
const SHOW_SEARCH_TERMS_ITEM_ID = "searchShowSearchTermCheckbox";
const SEARCH_SUGGESTIONS_GROUP_ID = "searchSuggestions";
const SHOW_SUGGESTIONS_ITEM_ID = "suggestionsInSearchFieldsCheckbox";

// The Firefox Suggest sponsored and dismissed suggestion controls are nested
// under the address bar header. Flash locks Suggest off, so these never apply
// and are removed from the search pane.
const HIDDEN_SUGGEST_ITEM_IDS = [
  "firefoxSuggestAll",
  "dismissedSuggestionsDescription",
];

// Mozilla shows the Suggest brand name as the address bar header when Suggest is
// enabled; Flash uses a neutral "Suggestions" label instead.
const MOZ_SUGGEST_HEADER_L10N_ID = "addressbar-header-firefox-suggest-2";
const FLASH_SUGGEST_HEADER_L10N_ID =
  "flash-addressbar-header-suggestions";

// No explicit control on these items, so they use the default moz-checkbox
// like the surrounding Mozilla options.
const FLASH_SUGGESTIONS_PROXY_ITEM = {
  id: "flashSearchSuggestionsProxy",
  l10nId: "flash-search-suggestions-proxy-option",
  controlAttrs: {
    badge: "flash-exclusive",
    searchkeywords: "search terms privacy proxy autocomplete suggestions",
  },
};

// Rendered directly underneath "Show search terms in the address bar on
// results pages" in the default engine group.
const FLASH_DISABLE_AI_ITEM = {
  id: "flashSearchDisableAI",
  l10nId: "flash-search-disable-ai-option",
  controlAttrs: {
    badge: "flash-exclusive",
    searchkeywords: "ai artificial intelligence search disable",
  },
};

const ADDRESS_BAR_BEHAVIOR_ITEM = {
  id: "flashAddressBarBehavior",
  l10nId: "flash-search-address-bar-behavior-heading",
  control: "moz-fieldset",
  controlAttrs: {
    badge: "flash-exclusive",
    headinglevel: 2,
  },
  items: [
    {
      id: "flashClickSelectsAll",
      l10nId: "flash-search-click-selects-all-toggle",
      control: "moz-toggle",
      controlAttrs: {
        searchkeywords: "address bar search bar click select all",
      },
    },
    {
      id: "flashDoubleClickSelectsAll",
      l10nId: "flash-search-double-click-selects-all-toggle",
      control: "moz-toggle",
      controlAttrs: {
        searchkeywords: "address bar search bar double click select all",
      },
    },
    ...ADDRESS_BAR_APPEARANCE_ITEMS,
  ],
};

Preferences.addAll([
  { id: CLICK_SELECTS_ALL_PREF, type: "bool" },
  { id: DOUBLE_CLICK_SELECTS_ALL_PREF, type: "bool" },
  { id: SUGGESTIONS_PROXY_PREF, type: "bool" },
  { id: DISABLE_AI_PREF, type: "bool" },
]);

Preferences.addSetting({ id: "flashAddressBarBehavior" });
Preferences.addSetting({
  id: "flashClickSelectsAll",
  pref: CLICK_SELECTS_ALL_PREF,
});
Preferences.addSetting({
  id: "flashDoubleClickSelectsAll",
  pref: DOUBLE_CLICK_SELECTS_ALL_PREF,
});
Preferences.addSetting({
  id: "flashSearchSuggestionsProxy",
  pref: SUGGESTIONS_PROXY_PREF,
});
Preferences.addSetting({
  id: "flashSearchDisableAI",
  pref: DISABLE_AI_PREF,
});

function appendAddressBarBehavior(group) {
  if (group.items.some(item => item.id === "flashAddressBarBehavior")) {
    return;
  }
  group.items.push(ADDRESS_BAR_BEHAVIOR_ITEM);
}

function removeSponsoredSuggestItems(group) {
  const header = group.items.find(item => item.id === SUGGEST_HEADER_ID);
  if (!header || !Array.isArray(header.items)) {
    return;
  }
  header.items = header.items.filter(
    item => !HIDDEN_SUGGEST_ITEM_IDS.includes(item.id)
  );
}

function amendSuggestGroup(group) {
  if (!group || !Array.isArray(group.items)) {
    return;
  }
  removeSponsoredSuggestItems(group);
  appendAddressBarBehavior(group);
}

function amendDefaultEngineGroup(group) {
  if (!group || !Array.isArray(group.items)) {
    return;
  }
  group.items = group.items.filter(
    item => item.id !== FLASH_DISABLE_AI_ITEM.id
  );
  const anchor = group.items.findIndex(
    item => item.id === SHOW_SEARCH_TERMS_ITEM_ID
  );
  if (anchor === -1) {
    return;
  }
  group.items.splice(anchor + 1, 0, FLASH_DISABLE_AI_ITEM);
}

function amendSearchSuggestionsGroup(group) {
  if (!group || !Array.isArray(group.items)) {
    return;
  }
  const parent = group.items.find(
    item => item.id === SHOW_SUGGESTIONS_ITEM_ID
  );
  if (!parent || !Array.isArray(parent.items)) {
    return;
  }
  parent.items = parent.items.filter(
    item => item.id !== FLASH_SUGGESTIONS_PROXY_ITEM.id
  );
  parent.items.push(FLASH_SUGGESTIONS_PROXY_ITEM);
}

// config/search.mjs registers its groups when the search pane loads, which is
// after this module. Amend them whether they are already registered or
// register later.
try {
  amendSuggestGroup(SettingGroupManager.get(SUGGEST_GROUP_ID));
} catch (_ex) {
  // Not registered yet; the wrapper below catches it.
}
try {
  amendDefaultEngineGroup(SettingGroupManager.get(DEFAULT_ENGINE_GROUP_ID));
} catch (_ex) {
  // Not registered yet; the wrapper below catches it.
}
try {
  amendSearchSuggestionsGroup(
    SettingGroupManager.get(SEARCH_SUGGESTIONS_GROUP_ID)
  );
} catch (_ex) {
  // Not registered yet; the wrapper below catches it.
}

const origRegisterGroups =
  SettingGroupManager.registerGroups.bind(SettingGroupManager);
SettingGroupManager.registerGroups = groups => {
  if (groups?.[SUGGEST_GROUP_ID]) {
    amendSuggestGroup(groups[SUGGEST_GROUP_ID]);
  }
  if (groups?.[DEFAULT_ENGINE_GROUP_ID]) {
    amendDefaultEngineGroup(groups[DEFAULT_ENGINE_GROUP_ID]);
  }
  if (groups?.[SEARCH_SUGGESTIONS_GROUP_ID]) {
    amendSearchSuggestionsGroup(groups[SEARCH_SUGGESTIONS_GROUP_ID]);
  }
  return origRegisterGroups(groups);
};

// Rewrite the address bar header label without editing the Mozilla setting.
function wrapSuggestHeaderLabel(config) {
  if (config._flashGenericLabel) {
    return;
  }
  config._flashGenericLabel = true;
  const origGetControlConfig = config.getControlConfig;
  config.getControlConfig = (...args) => {
    const result = origGetControlConfig
      ? origGetControlConfig(...args)
      : args[0];
    if (result?.l10nId === MOZ_SUGGEST_HEADER_L10N_ID) {
      return { ...result, l10nId: FLASH_SUGGEST_HEADER_L10N_ID };
    }
    return result;
  };
}

const existingHeader = Preferences.getSetting(SUGGEST_HEADER_ID);
if (existingHeader) {
  wrapSuggestHeaderLabel(existingHeader.config);
}

const origAddSetting = Preferences.addSetting.bind(Preferences);
Preferences.addSetting = config => {
  if (
    config.id === SUGGEST_HEADER_ID &&
    !Preferences.getSetting(SUGGEST_HEADER_ID)
  ) {
    wrapSuggestHeaderLabel(config);
  }
  return origAddSetting(config);
};
