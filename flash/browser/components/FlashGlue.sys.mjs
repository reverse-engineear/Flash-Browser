/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const lazy = {};

ChromeUtils.defineESModuleGetters(lazy, {
  ICloudPasswordsIntegration:
    "resource:///modules/ICloudPasswordsIntegration.sys.mjs",
  LiveBookmarksUI: "resource:///modules/LiveBookmarksUI.sys.mjs",
  PrivateTab: "resource:///modules/PrivateTab.sys.mjs",
  StatusBar: "resource:///modules/StatusBar.sys.mjs",
  TabFeatures: "resource:///modules/TabFeatures.sys.mjs",
  TabGrouping: "resource:///modules/TabGrouping.sys.mjs",
  TreeTabsStore: "resource:///modules/TreeTabsStore.sys.mjs",
  TreeTabsUI: "resource:///modules/TreeTabsUI.sys.mjs",
  UICustomizations: "resource:///modules/UICustomizations.sys.mjs",
  FlashBlockerExtensionDetector:
    "resource:///modules/FlashBlockerExtensionDetector.sys.mjs",
  FlashBlockerPanel: "resource:///modules/FlashBlockerPanel.sys.mjs",
  FlashBlockerService: "resource:///modules/FlashBlockerService.sys.mjs",
  FlashSearchExtensionPolicy:
    "resource:///modules/FlashSearchExtensionPolicy.sys.mjs",
  FlashSearchTweaks: "resource:///modules/FlashSearchTweaks.sys.mjs",
  FlashBrowserStyle: "resource:///modules/FlashBrowserStyle.sys.mjs",
  FlashStyles: "resource:///modules/FlashStyles.sys.mjs",
  FlashTheme: "resource:///modules/FlashTheme.sys.mjs",
  FlashThemeColors: "resource:///modules/FlashThemeColors.sys.mjs",
});

const MIGRATION_PREF = "browser.migration.flash_version";
const LEGACY_STYLE_PREF = "browser.theme.enableFlashCustomizations";
const LEGACY_STOCK_STYLE = 2;
const GECKO_MIGRATION_PREF = "browser.migration.version";
// Last Gecko profile data version written by the ESR140-based 6.6 line.
const LAST_66_GECKO_VERSION = 155;
const NOVA_PREF = "browser.nova.enabled";
const MIGRATION_VERSION = 7;
const SIDEBAR_MIGRATION_VERSION = 4;
const SIDEBAR_REVAMP_PREF = "sidebar.revamp";
const SIDEBAR_DEFAULT_LAUNCHER_VISIBLE_PREF =
  "sidebar.revamp.defaultLauncherVisible";

function setBoolPrefIfUnset(pref, value) {
  if (
    !Services.prefs.prefHasUserValue(pref) &&
    !Services.prefs.prefIsLocked(pref)
  ) {
    Services.prefs.setBoolPref(pref, value);
  }
}

export const FlashGlue = {
  init() {
    // Bring the tree tabs store up before any window restores, so its session
    // restore handling and the one time pref migration run first.
    lazy.TreeTabsStore.init();

    this.migrateUI();
    lazy.FlashBrowserStyle.ensureCurrentStyle();

    lazy.FlashStyles.init();
    lazy.FlashTheme.init();
    lazy.FlashThemeColors.init();

    lazy.FlashSearchExtensionPolicy.init();
    lazy.FlashSearchTweaks.init();

    // Register the blocker window actors early so cosmetic filtering and
    // scriptlet hooks run for the first pages.
    ChromeUtils.registerWindowActor("FlashBlocker", {
      parent: {
        esModuleURI: "resource:///modules/FlashBlockerParent.sys.mjs",
      },
      child: {
        esModuleURI: "resource:///modules/FlashBlockerChild.sys.mjs",
        events: {
          DOMWindowCreated: {},
          DOMDocElementInserted: {},
        },
      },
      allFrames: true,
      messageManagerGroups: ["browsers"],
      // DOMWindowCreated can happen before URL match patterns settle.
      // Keep protocol matching broad and gate to http and https inside
      // the child.
      remoteTypes: ["web"],
    });

    // The blocked page actor handles the "Load anyway" click so the parent
    // can record a session permission before the navigation happens.
    ChromeUtils.registerWindowActor("FlashBlockedPage", {
      parent: {
        esModuleURI: "resource:///modules/FlashBlockedPageParent.sys.mjs",
      },
      child: {
        esModuleURI: "resource:///modules/FlashBlockedPageChild.sys.mjs",
        events: {
          click: {},
        },
      },
      matches: ["about:contentblocked?*"],
      allFrames: true,
    });

    // The onboarding page is served as about:welcome and talks to the parent
    // through this actor for locale switching and applying setup choices.
    ChromeUtils.registerWindowActor("FlashOnboarding", {
      parent: {
        esModuleURI: "resource:///modules/FlashOnboardingParent.sys.mjs",
      },
      child: {
        esModuleURI: "resource:///modules/FlashOnboardingChild.sys.mjs",
        events: {
          DOMDocElementInserted: {},
        },
      },
      matches: ["about:welcome", "about:welcome?*"],
      remoteTypes: ["parent", "privilegedabout"],
    });

    lazy.FlashBlockerPanel.init();
    lazy.FlashBlockerExtensionDetector.init();
    lazy.FlashBlockerService.init().catch(error =>
      console.error("FlashBlockerService startup init failed", error)
    );

    lazy.LiveBookmarksUI.init();
    lazy.PrivateTab.init();
    lazy.StatusBar.init();
    lazy.TabFeatures.init();
    lazy.TabGrouping.init();
    lazy.UICustomizations.init();
    Services.obs.addObserver(this, "browser-delayed-startup-finished");
  },

  observe(subject, topic) {
    switch (topic) {
      case "browser-delayed-startup-finished":
        lazy.LiveBookmarksUI.onWindowOpened(subject);
        lazy.PrivateTab.onWindowOpened(subject);
        lazy.StatusBar.onWindowOpened(subject);
        lazy.TabFeatures.onWindowOpened(subject);
        lazy.TabGrouping.onWindowOpened(subject);
        lazy.UICustomizations.onWindowOpened(subject);
        lazy.TreeTabsUI.onWindowOpened(subject);
        break;
    }
  },

  prepareProfileUpgrade() {
    lazy.ICloudPasswordsIntegration.init();
    const version = Services.prefs.getIntPref(MIGRATION_PREF, 0);
    // Previously locked prefs can mask old user values. Reset them before
    // New Tab starts, so unlocking stories cannot opt a profile in.
    if (version < 7) {
      for (const name of [
        "feeds.system.topstories",
        "feeds.section.topstories",
        "activationWindow.temp.topStoriesUserValue",
      ]) {
        const pref = `browser.newtabpage.activity-stream.${name}`;
        if (!Services.prefs.prefIsLocked(pref)) {
          Services.prefs.clearUserPref(pref);
        }
      }
    }
    if (version <= 0 || version >= SIDEBAR_MIGRATION_VERSION) {
      return;
    }

    setBoolPrefIfUnset(SIDEBAR_REVAMP_PREF, false);
    setBoolPrefIfUnset(SIDEBAR_DEFAULT_LAUNCHER_VISIBLE_PREF, false);
  },

  // Runs once per profile upgrade. Migrations for profiles coming from
  // earlier Flash versions go here, keyed on the version they left
  // off at. Versions 1 through 3 are pre-6.7 releases (6.6.17 wrote 3),
  // version 4 is Flash 6.7.0.
  migrateUI() {
    this.prepareProfileUpgrade();

    const version = Services.prefs.getIntPref(MIGRATION_PREF, 0);
    if (version >= MIGRATION_VERSION) {
      return;
    }

    if (version > 0 && version < 5) {
      // The legacy pref defaulted to 1 (customizations on) through 6.6.17 and
      // to 2 (off) from the 6.7 betas onwards, so an unset pref means Photon
      // on the former and Nova or Proton on the latter. Version 3 was written
      // by both 6.6.17 and the ESR153-based betas; the Gecko profile data
      // version tells them apart.
      const from66 =
        version < 3 ||
        (version == 3 &&
          Services.prefs.getIntPref(GECKO_MIGRATION_PREF, 0) <=
            LAST_66_GECKO_VERSION);
      const legacy = Services.prefs.getIntPref(
        LEGACY_STYLE_PREF,
        from66 ? 1 : LEGACY_STOCK_STYLE
      );
      let style = "photon";
      if (legacy == LEGACY_STOCK_STYLE) {
        style = Services.prefs.getBoolPref(NOVA_PREF, true) ? "nova" : "proton";
      }

      if (version == 4) {
        lazy.FlashBrowserStyle.clearGeneratedPrefs(style);
      }
      lazy.FlashBrowserStyle.setStyle(style);
    }

    Services.prefs.setIntPref(MIGRATION_PREF, MIGRATION_VERSION);
  },
};
