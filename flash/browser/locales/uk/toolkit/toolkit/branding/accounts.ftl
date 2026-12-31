# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# “Account” can be localized, “Firefox” must be treated as a brand,
# and kept in English.
-fxaccount-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] облікового запису Flash
               *[upper] Облікового запису Flash
            }
        [dat]
            { $capitalization ->
                [lower] обліковому записі Flash
               *[upper] Обліковому записі Flash
            }
        [acc]
            { $capitalization ->
                [lower] обліковий запис Flash
               *[upper] Обліковий запис Flash
            }
        [abl]
            { $capitalization ->
                [lower] обліковим записом Flash
               *[upper] Обліковим записом Flash
            }
       *[nom]
            { $capitalization ->
                [lower] обліковий запис Flash
               *[upper] Обліковий запис Flash
            }
    }
