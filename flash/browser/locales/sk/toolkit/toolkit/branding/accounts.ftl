# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# “Account” can be localized, “Firefox” must be treated as a brand,
# and kept in English.
-fxaccount-brand-name =
    { $case ->
        [gen]
            { $capitalization ->
                [sentence] účtu Flash
               *[title] Účtu Flash
            }
        [dat]
            { $capitalization ->
                [sentence] účtu Flash
               *[title] Účtu Flash
            }
        [acc]
            { $capitalization ->
                [sentence] účet Flash
               *[title] Účet Flash
            }
        [loc]
            { $capitalization ->
                [sentence] účte Flash
               *[title] Účte Flash
            }
        [ins]
            { $capitalization ->
                [sentence] účtom Flash
               *[title] Účtom Flash
            }
       *[nom]
            { $capitalization ->
                [sentence] účet Flash
               *[title] Účet Flash
            }
    }
