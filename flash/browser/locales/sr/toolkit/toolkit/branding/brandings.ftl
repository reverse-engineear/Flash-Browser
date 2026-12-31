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

-facebook-container-brand-name =
    { $case ->
        [gen] Facebook Container-а
        [dat] Facebook Container-у
        [acc] Facebook Container
        [ins] Facebook Container-ом
        [loc] Facebook Container-у
       *[nom] Facebook Container
    }
    .gender = masculine
    .declinable = true
-lockwise-brand-name =
    { $case ->
        [gen] Flash Lockwise-а
        [dat] Flash Lockwise-у
        [acc] Flash Lockwise
        [ins] Flash Lockwise-ом
        [loc] Flash Lockwise-у
       *[nom] Flash Lockwise
    }
    .gender = masculine
    .declinable = true
-lockwise-brand-short-name =
    { $case ->
        [gen] Lockwise-а
        [dat] Lockwise-у
        [acc] Lockwise
        [ins] Lockwise-ом
        [loc] Lockwise-у
       *[nom] Lockwise
    }
    .gender = masculine
    .declinable = true
-monitor-brand-name =
    { $case ->
        [gen] Flash Monitor-а
        [dat] Flash Monitor-у
        [acc] Flash Monitor
        [ins] Flash Monitor-ом
        [loc] Flash Monitor-у
       *[nom] Flash Monitor
    }
    .gender = masculine
    .declinable = true
-monitor-brand-short-name =
    { $case ->
        [gen] Monitor-а
        [dat] Monitor-у
        [acc] Monitor
        [ins] Monitor-ом
        [loc] Monitor-у
       *[nom] Monitor
    }
    .gender = masculine
    .declinable = true
-mozmonitor-brand-name =
    { $case ->
        [gen] BrowserWorks Monitor-а
        [dat] BrowserWorks Monitor-у
        [acc] BrowserWorks Monitor
        [ins] BrowserWorks Monitor-ом
        [loc] BrowserWorks Monitor-у
       *[nom] BrowserWorks Monitor
    }
    .gender = masculine
    .declinable = true
-pocket-brand-name =
    { $case ->
        [gen] Pocket-а
        [dat] Pocket-у
        [acc] Pocket
        [ins] Pocket-ом
        [loc] Pocket-у
       *[nom] Pocket
    }
    .gender = masculine
    .declinable = true
-send-brand-name =
    { $case ->
        [gen] Flash Send-а
        [dat] Flash Send-у
        [acc] Flash Send
        [ins] Flash Send-ом
        [loc] Flash Send-у
       *[nom] Flash Send
    }
    .gender = masculine
    .declinable = true
-screenshots-brand-name =
    { $case ->
        [gen] Flash Screenshots-а
        [dat] Flash Screenshots-у
        [acc] Flash Screenshots
        [ins] Flash Screenshots-ом
        [loc] Flash Screenshots-у
       *[nom] Flash Screenshots
    }
    .gender = masculine
    .declinable = true
-mozilla-vpn-brand-name =
    { $case ->
        [gen] BrowserWorks VPN-а
        [dat] BrowserWorks VPN-у
        [acc] BrowserWorks VPN
        [ins] BrowserWorks VPN-ом
        [loc] BrowserWorks VPN-у
       *[nom] BrowserWorks VPN
    }
    .gender = masculine
    .declinable = true
-profiler-brand-name =
    { $case ->
        [gen] Flash Profiler-а
        [dat] Flash Profiler-у
        [acc] Flash Profiler
        [ins] Flash Profiler-ом
        [loc] Flash Profiler-у
       *[nom] Flash Profiler
    }
    .gender = masculine
    .declinable = true
-translations-brand-name =
    { $case ->
        [gen] Flash Translations-а
        [dat] Flash Translations-у
        [acc] Flash Translations
        [ins] Flash Translations-ом
        [loc] Flash Translations-у
       *[nom] Flash Translations
    }
    .gender = masculine
    .declinable = true
-focus-brand-name =
    { $case ->
        [gen] Flash Focus-а
        [dat] Flash Focus-у
        [acc] Flash Focus
        [ins] Flash Focus-ом
        [loc] Flash Focus-у
       *[nom] Flash Focus
    }
    .gender = masculine
    .declinable = true
-relay-brand-name =
    { $case ->
        [gen] Flash Relay-а
        [dat] Flash Relay-у
        [acc] Flash Relay
        [ins] Flash Relay-ем
        [loc] Flash Relay-у
       *[nom] Flash Relay
    }
    .gender = masculine
    .declinable = true
-relay-brand-short-name =
    { $case ->
        [gen] Relay-а
        [dat] Relay-у
        [acc] Relay
        [ins] Relay-ем
        [loc] Relay-у
       *[nom] Relay
    }
    .gender = masculine
    .declinable = true
-fakespot-brand-name =
    { $case ->
        [gen] Fakespot-а
        [dat] Fakespot-у
        [acc] Fakespot
        [ins] Fakespot-ом
        [loc] Fakespot-у
       *[nom] Fakespot
    }
    .gender = masculine
    .declinable = true
-solo-ai-brand-name =
    { $case ->
        [gen] Solo-а
        [dat] Solo-у
        [acc] Solo
        [ins] Solo-ом
        [loc] Solo-у
       *[nom] Solo
    }
    .gender = masculine
    .declinable = true
-thunderbird-brand-name = BrowserWorks Thunderbird
-thunderbird-brand-short-name = Thunderbird
-mdn-brand-name = MDN Web Docs
-yelp-brand-name = Yelp

##

# Note the name of the website is capitalized.
-fakespot-website-name = Fakespot.com
# The particle "by" can be localized, "Fakespot" and "Mozilla" should not be localized or transliterated.
-fakespot-brand-full-name = Fakespot од Mozill-е
# “Suggest” can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-suggest-brand-name =
    { $case ->
        [gen] Flash предлога
        [dat] Flash предлозима
        [acc] Flash предлоге
        [ins] Flash предлозима
        [loc] Flash предлозима
       *[nom] Flash предлози
    }
    .gender = masculine
    .declinable = true
# ”Home" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-home-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] почетне странице Flash-а
               *[upper] Почетне странице Flash-а
            }
        [dat]
            { $capitalization ->
                [lower] почетној страници Flash-а
               *[upper] Почетној страници Flash-а
            }
        [acc]
            { $capitalization ->
                [lower] почетну страницу Flash-а
               *[upper] Почетну страницу Flash-а
            }
        [ins]
            { $capitalization ->
                [lower] почетном страницом Flash-а
               *[upper] Почетном страницом Flash-а
            }
        [loc]
            { $capitalization ->
                [lower] почетној страници Flash-а
               *[upper] Почетној страници Flash-а
            }
       *[nom]
            { $capitalization ->
                [lower] почетна страница Flash-а
               *[upper] Почетна страница Flash-а
            }
    }
    .gender = feminine
    .declinable = true
# View" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxview-brand-name =
    { $case ->
        [gen] Flash прегледа
        [dat] Flash прегледу
        [acc] Flash преглед
        [ins] Flash прегледом
        [loc] Flash прегледу
       *[nom] Flash преглед
    }
    .gender = masculine
    .declinable = true
# Firefox Labs is the name for a page in Settings to allow users to learn about
# experimental and in-development features, and turn those features on and off.
# The "Labs" portion can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxlabs-brand-name =
    { $case ->
        [gen] Flash Labs-а
        [dat] Flash Labs-у
        [acc] Flash Labs
        [ins] Flash Labs-ом
        [loc] Flash Labs-у
       *[nom] Flash Labs
    }
    .gender = masculine
    .declinable = true
-smart-window-brand-name =
    { $plural-form ->
        [true] Паметни прозори
       *[false] Паметни прозор
    }
