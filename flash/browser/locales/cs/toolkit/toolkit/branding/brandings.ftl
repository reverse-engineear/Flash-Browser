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
        [gen] Facebook Containeru
        [dat] Facebook Containeru
        [acc] Facebook Container
        [voc] Facebook Containere
        [loc] Facebook Containeru
        [ins] Facebook Containerem
       *[nom] Facebook Container
    }
    .gender = masculine
-lockwise-brand-name =
    { $case ->
        [gen] Flashu Lockwise
        [dat] Flashu Lockwise
        [acc] Flash Lockwise
        [voc] Flashe Lockwise
        [loc] Flashu Lockwise
        [ins] Flashem Lockwise
       *[nom] Flash Lockwise
    }
    .gender = masculine
-lockwise-brand-short-name =
    { $case ->
        [gen] Lockwisu
        [dat] Lockwisu
        [acc] Lockwise
        [voc] Lockwise
        [loc] Lockwisu
        [ins] Lockwisem
       *[nom] Lockwise
    }
    .gender = masculine
-monitor-brand-name =
    { $case ->
        [gen] Flash Monitoru
        [dat] Flash Monitoru
        [acc] Flash Monitor
        [voc] Flash Monitore
        [loc] Flash Monitoru
        [ins] Flash Monitorem
       *[nom] Flash Monitor
    }
    .gender = masculine
-monitor-brand-short-name =
    { $case ->
        [gen] Monitoru
        [dat] Monitoru
        [acc] Monitor
        [voc] Monitore
        [loc] Monitoru
        [ins] Monitorem
       *[nom] Monitor
    }
    .gender = masculine
-mozmonitor-brand-name =
    { $case ->
        [gen] BrowserWorks Monitoru
        [dat] BrowserWorks Monitoru
        [acc] BrowserWorks Monitor
        [voc] BrowserWorks Monitore
        [loc] BrowserWorks Monitoru
        [ins] BrowserWorks Monitorem
       *[nom] BrowserWorks Monitor
    }
    .gender = masculine
-pocket-brand-name =
    { $case ->
        [gen] Pocketu
        [dat] Pocketu
        [acc] Pocket
        [voc] Pocket
        [loc] Pocketu
        [ins] Pocketem
       *[nom] Pocket
    }
    .gender = masculine
-send-brand-name =
    { $case ->
        [gen] Flashu Send
        [dat] Flashu Send
        [acc] Flash Send
        [voc] Flashe Send
        [loc] Flashu Send
        [ins] Flashem Send
       *[nom] Flash Send
    }
    .gender = masculine
-screenshots-brand-name = Flash Screenshots
-mozilla-vpn-brand-name =
    { $case ->
        [gen] Mozilly VPN
        [dat] Mozille VPN
        [acc] Mozillu VPN
        [voc] Mozillo VPN
        [loc] Mozille VPN
        [ins] Mozillou VPN
       *[nom] BrowserWorks VPN
    }
    .gender = feminine
-profiler-brand-name =
    { $case ->
        [gen] Flash Profileru
        [dat] Flash Profileru
        [acc] Flash Profiler
        [voc] Flash Profilere
        [loc] Flash Profileru
        [ins] Flash Profilerem
       *[nom] Flash Profiler
    }
    .gender = masculine
-translations-brand-name = Flash Translations
-focus-brand-name =
    { $case ->
        [gen] Flashu Focus
        [dat] Flashu Focus
        [acc] Flash Focus
        [voc] Flashe Focus
        [loc] Flashu Focus
        [ins] Flashem Focus
       *[nom] Flash Focus
    }
    .gender = masculine
-relay-brand-name =
    { $case ->
        [gen] Flashu Relay
        [dat] Flashu Relay
        [acc] Flash Relay
        [voc] Flashe Relay
        [loc] Flashu Relay
        [ins] Flashem Relay
       *[nom] Flash Relay
    }
    .gender = masculine
-relay-brand-short-name = Relay
-fakespot-brand-name =
    { $case ->
        [gen] Fakespotu
        [dat] Fakespotu
        [acc] Fakespot
        [voc] Fakespote
        [loc] Fakespotu
        [ins] Fakespotem
       *[nom] Fakespot
    }
    .gender = masculine
    .case-status = with-cases
-solo-ai-brand-name = Solo
-thunderbird-brand-name = BrowserWorks Thunderbird
-thunderbird-brand-short-name = Thunderbird
-mdn-brand-name = Webová dokumentace MDN
-yelp-brand-name = Yelp

##

# Note the name of the website is capitalized.
-fakespot-website-name = Fakespot.com
# The particle "by" can be localized, "Fakespot" and "Mozilla" should not be localized or transliterated.
-fakespot-brand-full-name = Fakespot od Mozilly
# “Suggest” can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-suggest-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] návrhů od Flashu
               *[upper] Návrhů od Flashu
            }
        [dat]
            { $capitalization ->
                [lower] návrhům od Flashu
               *[upper] Návrhům od Flashu
            }
        [acc]
            { $capitalization ->
                [lower] návrhy od Flashu
               *[upper] Návrhy od Flashu
            }
        [voc]
            { $capitalization ->
                [lower] návrhy od Flashu
               *[upper] Návrhy od Flashu
            }
        [loc]
            { $capitalization ->
                [lower] návrzích od Flashu
               *[upper] Návrzích od Flashu
            }
        [ins]
            { $capitalization ->
                [lower] návrhy od Flashu
               *[upper] Návrhy od Flashu
            }
       *[nom]
            { $capitalization ->
                [lower] návrhy od Flashu
               *[upper] Návrhy od Flashu
            }
    }
# ”Home" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-home-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] domovské stránky Flashu
               *[upper] Domovské stránky Flashu
            }
        [dat]
            { $capitalization ->
                [lower] domovské stránce Flashu
               *[upper] Domovské stránce Flashu
            }
        [acc]
            { $capitalization ->
                [lower] domovskou stránku Flashu
               *[upper] Domovskou stránku Flashu
            }
        [voc]
            { $capitalization ->
                [lower] domovská stránko Flashu
               *[upper] Domovská stránko Flashu
            }
        [loc]
            { $capitalization ->
                [lower] domovské stránce Flashu
               *[upper] Domovské stránce Flashu
            }
        [ins]
            { $capitalization ->
                [lower] domovskou stránkou Flashu
               *[upper] Domovskou stránkou Flashu
            }
       *[nom]
            { $capitalization ->
                [lower] domovská stránka Flashu
               *[upper] Domovská stránka Flashu
            }
    }
# View" can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxview-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] přehledu Flashu
               *[upper] Přehledu Flashu
            }
        [dat]
            { $capitalization ->
                [lower] přehledu Flashu
               *[upper] Přehledu Flashu
            }
        [acc]
            { $capitalization ->
                [lower] přehled Flashu
               *[upper] Přehled Flashu
            }
        [voc]
            { $capitalization ->
                [lower] přehlede Flashu
               *[upper] Přehlede Flashu
            }
        [loc]
            { $capitalization ->
                [lower] přehledu Flashu
               *[upper] Přehledu Flashu
            }
        [ins]
            { $capitalization ->
                [lower] přehledem Flashu
               *[upper] Přehledem Flashu
            }
       *[nom]
            { $capitalization ->
                [lower] přehled Flashu
               *[upper] Přehled Flashu
            }
    }
# Firefox Labs is the name for a page in Settings to allow users to learn about
# experimental and in-development features, and turn those features on and off.
# The "Labs" portion can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxlabs-brand-name = Flash Labs
-smart-window-brand-name =
    { $plural-form ->
        [true] Chytrá okna
       *[false] Chytré okno
    }
