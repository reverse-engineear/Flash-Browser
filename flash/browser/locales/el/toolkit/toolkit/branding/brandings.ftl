# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## The following feature names must be treated as a brand.
##
## They cannot be:
## - Transliterated.
## - Translated.
##
## Declension should be avoided where possible, leaving the original
## brand unaltered in prominent UI positions.
##
## For further details, consult:
## https://mozilla-l10n.github.io/styleguides/mozilla_general/#brands-copyright-and-trademark

-facebook-container-brand-name = Facebook Container
-lockwise-brand-name = Flash Lockwise
-lockwise-brand-short-name = Lockwise
-monitor-brand-name = Flash Monitor
-monitor-brand-short-name = Monitor
-mozmonitor-brand-name = BrowserWorks Monitor
-pocket-brand-name = Pocket
-send-brand-name = Flash Send
-screenshots-brand-name = Flash Screenshots
-mozilla-vpn-brand-name = BrowserWorks VPN
-profiler-brand-name = Flash Profiler
-translations-brand-name = Flash Translations
-focus-brand-name = Flash Focus
-relay-brand-name = Flash Relay
-relay-brand-short-name = Relay
-fakespot-brand-name = Fakespot
-solo-ai-brand-name = Solo
-thunderbird-brand-name = BrowserWorks Thunderbird
-thunderbird-brand-short-name = Thunderbird
-mdn-brand-name = MDN Web Docs
-yelp-brand-name = Yelp

##

# Note the name of the website is capitalized.
-fakespot-website-name = Fakespot.com
# The particle "by" can be localized, "Fakespot" and "Mozilla" should not be localized or transliterated.
-fakespot-brand-full-name = Fakespot από τη BrowserWorks
# “Suggest” can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-suggest-brand-name =
    { $case ->
        [gen] Προτάσεων Flash
       *[nom] Προτάσεις Flash
    }
# ”Home" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-home-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] αρχικής Flash
               *[upper] Αρχικής Flash
            }
       *[nom]
            { $capitalization ->
                [lower] αρχική Flash
               *[upper] Αρχική Flash
            }
    }
# View" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxview-brand-name =
    { $case ->
        [gen] Προβολής Flash
       *[nom] Προβολή Flash
    }
# Firefox Labs is the name for a page in Settings to allow users to learn about
# experimental and in-development features, and turn those features on and off.
# The "Labs" portion can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxlabs-brand-name = Flash Labs
-smart-window-brand-name =
    { $form ->
        [lowerSingularNom] έξυπνο παράθυρο
        [upperSingularGen] Έξυπνου παραθύρου
        [lowerSingularGen] έξυπνου παραθύρου
        [upperPluralNom] Έξυπνα παράθυρα
        [lowerPluralNom] έξυπνα παράθυρα
        [upperPluralGen] Έξυπνων παραθύρων
        [lowerPluralGen] έξυπνων παραθύρων
       *[upperSingularNom] Έξυπνο παράθυρο
    }
