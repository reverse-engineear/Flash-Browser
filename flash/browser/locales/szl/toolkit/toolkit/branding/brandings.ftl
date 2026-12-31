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
        [gen] Facebook Containera
        [dat] Facebook Containerowi
        [acc] Facebook Container
        [loc] Facebook Containerze
        [ins] Facebook Containerym
        [voc] Facebook Containerze
       *[nom] Facebook Container
    }
    .gender = masculine
-lockwise-brand-name =
    { $case ->
        [gen] Flash Lockwise'a
        [dat] Flash Lockwise'owi
        [acc] Flash Lockwise
        [loc] Flash Lockwise'ie
        [ins] Flash Lockwise'ym
        [voc] Flash Locwise'ie
       *[nom] Flash Lockwise
    }
    .gender = masculine
-lockwise-brand-short-name =
    { $case ->
        [gen] Lockwise'a
        [dat] Lockwise'owi
        [acc] Lockwise
        [loc] Lockwise'ie
        [ins] Lockwise'ym
        [voc] Locwise'ie
       *[nom] Lockwise
    }
    .gender = masculine
-monitor-brand-name =
    { $case ->
        [gen] Flash Mōnitora
        [dat] Flash Mōnitorowi
        [acc] Flash Mōnitōr
        [loc] Flash Mōnitorze
        [ins] Flash Mōnitorym
        [voc] Flash Mōnitorze
       *[nom] Flash Mōnitōr
    }
    .gender = masculine
-monitor-brand-short-name = Monitor
-mozmonitor-brand-name = BrowserWorks Monitor
-pocket-brand-name =
    { $case ->
        [gen] Pocketa
        [dat] Pocketowi
        [acc] Pocket
        [loc] Pockecie
        [ins] Pocketym
        [voc] Pockecie
       *[nom] Pocket
    }
    .gender = masculine
-send-brand-name =
    { $case ->
        [gen] Flash Senda
        [dat] Flash Sendowi
        [acc] Flash Send
        [loc] Flash Sendzie
        [ins] Flash Sendym
        [voc] Flash Sendzie
       *[nom] Flash Send
    }
    .gender = masculine
-screenshots-brand-name = Flash Screenshots
-mozilla-vpn-brand-name = BrowserWorks VPN
-profiler-brand-name = Flash Profiler
-translations-brand-name = Flash Translations
-focus-brand-name = Flash Focus
-relay-brand-name = Flash Relay
-relay-brand-short-name = Relay
-solo-ai-brand-name = Solo
-thunderbird-brand-name = BrowserWorks Thunderbird
-thunderbird-brand-short-name = Thunderbird
-yelp-brand-name = Yelp

##

# “Suggest” can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefox-suggest-brand-name = Flash doradzo
# Firefox Labs is the name for a page in Settings to allow users to learn about
# experimental and in-development features, and turn those features on and off.
# The "Labs" portion can be localized, “Firefox” must be treated as a brand
# and kept in English.
-firefoxlabs-brand-name = Flash Labs
