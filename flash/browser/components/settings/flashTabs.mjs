/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import MozInputNumber from "chrome://global/content/elements/moz-input-number.mjs";
import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const TABBAR_POSITION_PREF = "browser.tabs.toolbarposition";
const BOOKMARKS_POSITION_PREF = "browser.bookmarks.toolbarposition";
const VERTICAL_TABS_PREF = "sidebar.verticalTabs";
const SIDEBAR_AUTO_HIDE_PREF = "sidebar.autoHide";
const SIDEBAR_VISIBILITY_PREF = "sidebar.visibility";
const AUTO_GROUP_PREF = "browser.tabs.autoGroupNewTabs";
const PLACEMENT_PREF = "browser.tabs.autoGroupNewTabs.placement";

const TREE_ENABLED_PREF = "browser.tabs.verticalTabs.tree.enabled";
const TREE_MAX_DEPTH_PREF = "browser.tabs.verticalTabs.tree.maxDepth";
const TREE_INDENT_PREF = "browser.tabs.verticalTabs.tree.indentPx";
const MAX_INT_PREF = 2147483647;
let lastTreeMaxDepth = 6;

/** moz-input-number does not yet forward numeric bounds or validate changes. */
class FlashInputInteger extends MozInputNumber {
  static properties = { min: { type: Number } };

  constructor() {
    super();
    this.min = 0;
    this.required = true;
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    this.inputEl.required = true;
    this.inputEl.min = this.min;
    this.inputEl.max = MAX_INT_PREF;
    this.inputEl.step = 1;
  }

  redispatchEvent(event) {
    if (event.type == "change" && !this.inputEl.reportValidity()) {
      event.stopPropagation();
      return;
    }
    super.redispatchEvent(event);
  }
}
customElements.define("flash-input-integer", FlashInputInteger);

const TOGGLES = [
  {
    id: "flash-tabs-close-by-double-click",
    l10nId: "flash-tabs-close-by-double-click-toggle",
    pref: "browser.tabs.closeTabByDblclick",
    fieldset: "display",
  },
  {
    id: "flash-tabs-duplicate-menu",
    l10nId: "flash-tabs-duplicate-menu-toggle",
    pref: "browser.tabs.duplicateTab",
    fieldset: "menu",
  },
  {
    id: "flash-tabs-copy-url-menu",
    l10nId: "flash-tabs-copy-url-menu-toggle",
    pref: "browser.tabs.copyurl",
    fieldset: "menu",
  },
  {
    id: "flash-tabs-copy-active-url",
    l10nId: "flash-tabs-copy-active-url-toggle",
    pref: "browser.tabs.copyurl.activetab",
    fieldset: "menu",
  },
  {
    id: "flash-tabs-copy-all-urls-menu",
    l10nId: "flash-tabs-copy-all-urls-menu-toggle",
    pref: "browser.tabs.copyallurls",
    fieldset: "menu",
  },
  {
    id: "flash-tabs-restart-menu",
    l10nId: "flash-tabs-restart-menu-toggle",
    pref: "browser.restart_menu.showpanelmenubtn",
    fieldset: "restart",
  },
  {
    id: "flash-tabs-restart-confirm",
    l10nId: "flash-tabs-restart-confirm-toggle",
    pref: "browser.restart_menu.requireconfirm",
    fieldset: "restart",
  },
  {
    id: "flash-tabs-restart-clear-cache",
    l10nId: "flash-tabs-restart-clear-cache-toggle",
    pref: "browser.restart_menu.purgecache",
    fieldset: "restart",
  },
  {
    id: "flash-tabs-pinned-icon-only",
    l10nId: "flash-tabs-pinned-icon-only-toggle",
    pref: "browser.tabs.pinnedIconOnly",
    fieldset: "display",
  },
  {
    id: "flash-tabs-italicize-unread",
    l10nId: "flash-tabs-italicize-unread-toggle",
    pref: "browser.tabs.italicizeUnread",
    fieldset: "display",
  },
  {
    id: "flash-tabs-hide-close-buttons",
    l10nId: "flash-tabs-hide-close-buttons-toggle",
    pref: "browser.tabs.closeButtons",
    fieldset: "display",
  },
  {
    id: "flash-tabs-keep-window-open-with-last-tab",
    l10nId: "flash-tabs-keep-window-open-with-last-tab",
    pref: "browser.tabs.closeWindowWithLastTab",
    fieldset: "display",
    inverted: true,
  },
  {
    id: "flash-tabs-private-new-tab-button",
    l10nId: "flash-tabs-private-new-tab-button-toggle",
    pref: "browser.privateTab.showNewTabButton",
    fieldset: "display",
    supportPage: "flash-private-tabs",
  },
];

const TREE_CONTROLS = [
  {
    id: "flash-tree-auto-attach",
    l10nId: "flash-tabs-tree-auto-attach-select",
    pref: "browser.tabs.verticalTabs.tree.autoAttach",
    control: "moz-select",
    options: [
      {
        value: 0,
        l10nId: "flash-tabs-tree-auto-attach-option-root",
      },
      {
        value: 1,
        l10nId: "flash-tabs-tree-auto-attach-option-child",
      },
      {
        value: 2,
        l10nId: "flash-tabs-tree-auto-attach-option-sibling",
      },
    ],
  },
  {
    id: "flash-tree-auto-collapse-on-select",
    l10nId: "flash-tabs-tree-auto-collapse-on-select-toggle",
    pref: "browser.tabs.verticalTabs.tree.autoCollapse.onSelect",
    control: "moz-toggle",
    controlAttrs: {
      searchkeywords:
        "auto collapse auto-collapse automatic collapse expand tree tabs branches selection switch",
    },
  },
  {
    id: "flash-tree-auto-collapse-on-attach",
    l10nId: "flash-tabs-tree-auto-collapse-on-attach-toggle",
    pref: "browser.tabs.verticalTabs.tree.autoExpand.onAttach",
    control: "moz-toggle",
  },
  {
    id: "flash-tree-expand-native-group",
    l10nId: "flash-tabs-tree-expand-native-group-toggle",
    pref: "browser.tabs.verticalTabs.tree.expandNativeGroupOnTreeExpand",
    control: "moz-toggle",
    controlAttrs: {
      searchkeywords: "expand open branch native tab group tree",
    },
  },
  {
    id: "flash-tree-close-parent",
    l10nId: "flash-tabs-tree-close-parent-select",
    pref: "browser.tabs.verticalTabs.tree.closeParentBehavior",
    control: "moz-select",
    options: [
      {
        value: 0,
        l10nId: "flash-tabs-tree-close-parent-option-promote-first",
      },
      {
        value: 1,
        l10nId: "flash-tabs-tree-close-parent-option-promote-all",
      },
      {
        value: 2,
        l10nId: "flash-tabs-tree-close-parent-option-close-all",
      },
      {
        value: 3,
        l10nId: "flash-tabs-tree-close-parent-option-detach",
      },
      {
        value: 4,
        l10nId: "flash-tabs-tree-close-parent-option-group",
      },
    ],
  },
  {
    id: "flash-tree-successor",
    l10nId: "flash-tabs-tree-successor-toggle",
    pref: "browser.tabs.verticalTabs.tree.successorControl",
    control: "moz-toggle",
    controlAttrs: {
      searchkeywords: "successor close next active selected tab tree",
    },
  },
  {
    id: "flash-tree-drop-links",
    l10nId: "flash-tabs-tree-drop-links-select",
    pref: "browser.tabs.verticalTabs.tree.dropLinksOnTab",
    control: "moz-select",
    controlAttrs: {
      searchkeywords: "drag drop links ask remember child tabs tree",
    },
    options: [
      { value: 0, l10nId: "flash-tabs-tree-drop-links-option-load" },
      { value: 1, l10nId: "flash-tabs-tree-drop-links-option-ask" },
      {
        value: 2,
        l10nId: "flash-tabs-tree-drop-links-option-child",
      },
    ],
  },
  {
    id: "flash-tree-double-click",
    l10nId: "flash-tabs-tree-double-click-select",
    pref: "browser.tabs.verticalTabs.tree.doubleClickBehavior",
    control: "moz-select",
    options: [
      {
        value: 0,
        l10nId: "flash-tabs-tree-double-click-option-toggle",
      },
      {
        value: 1,
        l10nId: "flash-tabs-tree-double-click-option-close",
      },
      {
        value: 2,
        l10nId: "flash-tabs-tree-double-click-option-none",
      },
    ],
  },
  {
    id: "flash-tree-auto-group-pinned",
    l10nId: "flash-tabs-tree-auto-group-pinned-toggle",
    pref: "browser.tabs.verticalTabs.tree.autoGroup.pinnedOpener",
    control: "moz-toggle",
  },
  {
    id: "flash-tree-bookmark-restore",
    l10nId: "flash-tabs-tree-bookmark-restore-toggle",
    pref: "browser.tabs.verticalTabs.tree.bookmarks.restoreTree",
    control: "moz-toggle",
  },
  {
    id: "flash-tree-bookmark-group",
    l10nId: "flash-tabs-tree-bookmark-group-toggle",
    pref: "browser.tabs.verticalTabs.tree.bookmarks.autoGroup",
    control: "moz-toggle",
  },
  {
    id: "flash-tree-sticky-active",
    l10nId: "flash-tabs-tree-sticky-active-toggle",
    pref: "browser.tabs.verticalTabs.tree.sticky.activeTab",
    control: "moz-toggle",
  },
  {
    id: "flash-tree-propagate-muted",
    l10nId: "flash-tabs-tree-propagate-muted-toggle",
    pref: "browser.tabs.verticalTabs.tree.propagateMutedState",
    control: "moz-toggle",
  },
];

// sidebar.verticalTabs is already registered by the Mozilla pane module,
// so the dependency watches the pref directly instead of re adding it.
Preferences.addAll([
  { id: TABBAR_POSITION_PREF, type: "string" },
  { id: BOOKMARKS_POSITION_PREF, type: "string" },
  { id: SIDEBAR_AUTO_HIDE_PREF, type: "bool" },
  { id: AUTO_GROUP_PREF, type: "bool" },
  { id: PLACEMENT_PREF, type: "string" },
  { id: TREE_MAX_DEPTH_PREF, type: "int" },
  { id: TREE_INDENT_PREF, type: "int" },
  ...TREE_CONTROLS.map(({ pref, control }) => ({
    id: pref,
    type: control == "moz-toggle" ? "bool" : "int",
  })),
  ...TOGGLES.map(toggle => ({
    id: toggle.pref,
    type: "bool",
    inverted: toggle.inverted,
  })),
]);

Preferences.addSetting({
  id: "flash-vertical-tabs-active",
  get: () => Services.prefs.getBoolPref(VERTICAL_TABS_PREF, false),
  setup(emitChange) {
    Services.prefs.addObserver(VERTICAL_TABS_PREF, emitChange);
    return () => Services.prefs.removeObserver(VERTICAL_TABS_PREF, emitChange);
  },
});

Preferences.addSetting({
  id: "flash-sidebar-auto-hide",
  pref: SIDEBAR_AUTO_HIDE_PREF,
  deps: ["flash-vertical-tabs-active"],
  disabled: deps => !deps["flash-vertical-tabs-active"].value,
  get: value =>
    value &&
    Services.prefs.getStringPref(SIDEBAR_VISIBILITY_PREF) == "expand-on-hover",
  set(value) {
    if (value) {
      Services.prefs.setStringPref(SIDEBAR_VISIBILITY_PREF, "expand-on-hover");
    }
    return value;
  },
  setup(emitChange) {
    Services.prefs.addObserver(SIDEBAR_VISIBILITY_PREF, emitChange);
    return () =>
      Services.prefs.removeObserver(SIDEBAR_VISIBILITY_PREF, emitChange);
  },
});

Preferences.addSetting({
  id: "flash-tab-bar-position",
  pref: TABBAR_POSITION_PREF,
  deps: ["flash-vertical-tabs-active"],
  // The position pref only applies to the horizontal strip.
  disabled: deps => deps["flash-vertical-tabs-active"].value,
});

Preferences.addSetting({
  id: "flash-bookmarks-bar-position",
  pref: BOOKMARKS_POSITION_PREF,
});

Preferences.addSetting({
  id: "flash-auto-group-tabs",
  pref: AUTO_GROUP_PREF,
});

Preferences.addSetting({
  id: "flash-auto-group-placement",
  pref: PLACEMENT_PREF,
  deps: ["flash-auto-group-tabs"],
  disabled: deps => !deps["flash-auto-group-tabs"].value,
});

for (let toggle of TOGGLES) {
  Preferences.addSetting({ id: toggle.id, pref: toggle.pref });
}

// The tree master switch turns vertical tabs on alongside the tree, since the
// tree only renders in vertical mode. Turning it off leaves vertical tabs as is.
Preferences.addSetting({
  id: "flash-tree-tabs-enabled",
  get: () => Services.prefs.getBoolPref(TREE_ENABLED_PREF, false),
  set: value => {
    if (value) {
      Services.prefs.setBoolPref(VERTICAL_TABS_PREF, true);
    }
    Services.prefs.setBoolPref(TREE_ENABLED_PREF, !!value);
  },
  setup(emitChange) {
    Services.prefs.addObserver(TREE_ENABLED_PREF, emitChange);
    return () => Services.prefs.removeObserver(TREE_ENABLED_PREF, emitChange);
  },
});

// Every tree behavior control follows the master switch and greys out while
// the tree is off.
for (let { id, pref } of TREE_CONTROLS) {
  Preferences.addSetting({
    id,
    pref,
    deps: ["flash-tree-tabs-enabled"],
    disabled: deps => !deps["flash-tree-tabs-enabled"].value,
  });
}

Preferences.addSetting({
  id: "flash-tree-limit-depth",
  pref: TREE_MAX_DEPTH_PREF,
  get(value) {
    if (value >= 0) {
      lastTreeMaxDepth = value;
    }
    return value >= 0;
  },
  set: enabled => (enabled ? lastTreeMaxDepth : -1),
  deps: ["flash-tree-tabs-enabled"],
  disabled: deps => !deps["flash-tree-tabs-enabled"].value,
});

for (let [id, pref, min] of [
  ["flash-tree-max-depth", TREE_MAX_DEPTH_PREF, 0],
  ["flash-tree-indent", TREE_INDENT_PREF, 1],
]) {
  Preferences.addSetting({
    id,
    pref,
    get: value =>
      pref == TREE_MAX_DEPTH_PREF && value < 0 ? lastTreeMaxDepth : value,
    set(value, deps, setting) {
      const number = Number(value);
      return String(value).trim() &&
        Number.isInteger(number) &&
        number >= min &&
        number <= MAX_INT_PREF
        ? number
        : setting.pref.value;
    },
    deps: ["flash-tree-tabs-enabled", "flash-tree-limit-depth"],
    disabled: deps =>
      !deps["flash-tree-tabs-enabled"].value ||
      (pref == TREE_MAX_DEPTH_PREF && !deps["flash-tree-limit-depth"].value),
  });
}

for (let fieldset of [
  "flash-tabs-position",
  "flash-tabs-menu",
  "flash-tabs-restart",
  "flash-tabs-display",
  "flash-tabs-grouping",
  "flash-tabs-tree",
]) {
  Preferences.addSetting({ id: fieldset });
}

function toggleItems(fieldset) {
  return TOGGLES.filter(toggle => toggle.fieldset == fieldset).map(toggle => ({
    id: toggle.id,
    l10nId: toggle.l10nId,
    ...(toggle.supportPage && { supportPage: toggle.supportPage }),
    control: "moz-toggle",
  }));
}

SettingGroupManager.registerGroups({
  flashTabs: {
    l10nId: "flash-tabs-group",
    headingLevel: 2,
    controlAttrs: { badge: "flash-exclusive" },
    items: [
      {
        id: "flash-tabs-position",
        control: "moz-fieldset",
        l10nId: "flash-tabs-position-heading",
        supportPage: "flash-tab-and-toolbar-layout",
        headingLevel: 3,
        items: [
          {
            id: "flash-tab-bar-position",
            l10nId: "flash-tabs-tab-bar-position-select",
            control: "moz-select",
            controlAttrs: {
              searchkeywords: "tab bar position bottom toolbar",
            },
            options: [
              {
                value: "topabove",
                l10nId: "flash-tabs-tab-bar-option-top-above",
              },
              {
                value: "topbelow",
                l10nId: "flash-tabs-tab-bar-option-top-below",
              },
              {
                value: "bottomabove",
                l10nId: "flash-tabs-tab-bar-option-bottom-above",
              },
              {
                value: "bottombelow",
                l10nId: "flash-tabs-tab-bar-option-bottom-below",
              },
            ],
          },
          {
            id: "flash-bookmarks-bar-position",
            l10nId: "flash-tabs-bookmarks-bar-position-select",
            control: "moz-select",
            controlAttrs: {
              searchkeywords: "bookmarks toolbar position bottom",
            },
            options: [
              {
                value: "top",
                l10nId: "flash-tabs-bookmarks-bar-option-top",
              },
              {
                value: "bottom",
                l10nId: "flash-tabs-bookmarks-bar-option-bottom",
              },
            ],
          },
        ],
      },
      {
        id: "flash-tabs-menu",
        control: "moz-fieldset",
        l10nId: "flash-tabs-menu-heading",
        supportPage: "flash-tab-menu-and-display-controls",
        headingLevel: 3,
        items: toggleItems("menu"),
      },
      {
        id: "flash-tabs-restart",
        control: "moz-fieldset",
        l10nId: "flash-tabs-restart-heading",
        supportPage: "restart-flash",
        headingLevel: 3,
        items: toggleItems("restart"),
      },
      {
        id: "flash-tabs-display",
        control: "moz-fieldset",
        l10nId: "flash-tabs-display-heading",
        supportPage: "flash-tab-menu-and-display-controls",
        headingLevel: 3,
        items: toggleItems("display"),
      },
      {
        id: "flash-tabs-grouping",
        control: "moz-fieldset",
        l10nId: "flash-tabs-grouping-heading",
        supportPage: "flash-automatic-tab-grouping",
        headingLevel: 3,
        items: [
          {
            id: "flash-auto-group-tabs",
            l10nId: "flash-tabs-auto-group-toggle",
            control: "moz-toggle",
            controlAttrs: {
              searchkeywords: "automatic tab grouping group new tabs",
            },
          },
          {
            id: "flash-auto-group-placement",
            l10nId: "flash-tabs-auto-group-placement-select",
            control: "moz-select",
            options: [
              {
                value: "after",
                l10nId: "flash-tabs-auto-group-placement-option-after",
              },
              {
                value: "first",
                l10nId: "flash-tabs-auto-group-placement-option-first",
              },
              {
                value: "last",
                l10nId: "flash-tabs-auto-group-placement-option-last",
              },
            ],
          },
        ],
      },
      {
        id: "flash-tabs-tree",
        control: "moz-fieldset",
        l10nId: "flash-tabs-tree-heading",
        supportPage: "flash-tree-tabs",
        headingLevel: 3,
        items: [
          {
            id: "flash-tree-tabs-enabled",
            l10nId: "flash-tabs-tree-enable-toggle",
            control: "moz-toggle",
            controlAttrs: {
              searchkeywords: "tree style tabs nesting vertical",
            },
          },
          ...TREE_CONTROLS.map(({ pref: _pref, ...item }) => item),
          {
            id: "flash-tree-indent",
            l10nId: "flash-tabs-tree-indent-input",
            control: "flash-input-integer",
            controlAttrs: {
              min: 1,
              searchkeywords: "tree indentation spacing pixels level",
            },
          },
          {
            id: "flash-tree-limit-depth",
            l10nId: "flash-tabs-tree-limit-depth-toggle",
            control: "moz-toggle",
            controlAttrs: {
              searchkeywords:
                "tree maximum depth nesting levels limit unlimited",
            },
            items: [
              {
                id: "flash-tree-max-depth",
                l10nId: "flash-tabs-tree-max-depth-input",
                control: "flash-input-integer",
                controlAttrs: { min: 0 },
              },
            ],
          },
        ],
      },
    ],
  },
});

// Tree style tabs is a vertical tabs layout feature, so its controls render in
// the Firefox Browser layout group beneath the Show sidebar toggle instead of
// the Flash tabs section. Move the fieldset there and tag it as exclusive.
try {
  const tabsGroup = SettingGroupManager.get("flashTabs");
  const layoutGroup = SettingGroupManager.get("browserLayout");
  const treeIndex = tabsGroup.items.findIndex(
    item => item.id == "flash-tabs-tree"
  );
  const alreadyMoved = layoutGroup.items.some(
    item => item.id == "flash-tabs-tree"
  );
  if (treeIndex != -1 && !alreadyMoved) {
    const [treeFieldset] = tabsGroup.items.splice(treeIndex, 1);
    treeFieldset.controlAttrs = {
      ...treeFieldset.controlAttrs,
      badge: "flash-exclusive",
    };
    const sidebarIndex = layoutGroup.items.findIndex(
      item => item.id == "browserLayoutShowSidebar"
    );
    layoutGroup.items.splice(
      sidebarIndex == -1 ? layoutGroup.items.length : sidebarIndex + 1,
      0,
      {
        id: "flash-sidebar-auto-hide",
        l10nId: "flash-appearance-autohide-sidebar-toggle",
        control: "moz-toggle",
      },
      treeFieldset
    );
  }
} catch (_ex) {
  // Browser layout group unavailable; leave the tree controls in place.
}
