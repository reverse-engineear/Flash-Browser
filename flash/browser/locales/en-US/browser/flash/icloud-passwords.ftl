# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

flash-icloud-title = iCloud Passwords
flash-icloud-group =
    .label = { flash-icloud-title }
    .description = Use passwords from iCloud to autofill in Flash.
flash-icloud-landing-title = You’re using iCloud Passwords
flash-icloud-vault-notice =
    { PLATFORM() ->
        [macos] Flash uses iCloud to fill passwords on websites. View and edit your iCloud passwords in the Passwords app.
        [windows] Flash uses iCloud to fill passwords on websites. View and edit your iCloud passwords in the iCloud Passwords app.
       *[other] Flash uses iCloud to fill passwords on websites. View and edit your iCloud passwords in Apple’s password manager.
    }
flash-icloud-local-link = View passwords saved in Flash
flash-icloud-back-link = Back to iCloud Passwords

flash-icloud-experimental =
    .message = iCloud Passwords support is experimental. Some features may not work as expected.

flash-icloud-enable-toggle =
    .label = Use iCloud Passwords
flash-icloud-unlock = Unlock…
flash-icloud-unlock-button =
    .label = { flash-icloud-unlock }
flash-icloud-lock = Lock
flash-icloud-lock-button =
    .label = { flash-icloud-lock }
flash-icloud-manager =
    { PLATFORM() ->
        [macos] Open Passwords
        [windows] Open iCloud Passwords
       *[other] Open password manager
    }
flash-icloud-manager-button =
    .label = { flash-icloud-manager }
flash-icloud-settings-link = Password settings

flash-icloud-destination =
    .label = Save new passwords to
flash-icloud-destination-local =
    .label = Flash
flash-icloud-destination-icloud =
    .label = iCloud Passwords
flash-icloud-otp-toggle =
    .label = Autofill verification codes
flash-icloud-idle-timeout =
    .label = Lock after
# Variables:
#   $seconds (Number) - Idle time in seconds before locking the iCloud session.
flash-icloud-idle-seconds =
    .label =
        { $seconds ->
            [one] 1 second
           *[other] { $seconds } seconds
        }
# Variables:
#   $minutes (Number) - Idle time in minutes before locking the iCloud session.
flash-icloud-idle-minutes =
    .label =
        { $minutes ->
            [one] 1 minute
           *[other] { $minutes } minutes
        }
# Variables:
#   $hours (Number) - Idle time in hours before locking the iCloud session.
flash-icloud-idle-hours =
    .label =
        { $hours ->
            [one] 1 hour
           *[other] { $hours } hours
        }

flash-icloud-status-checking = Checking iCloud Passwords status…
flash-icloud-status-disabled = iCloud Passwords is off. Passwords saved in Flash are still available.
flash-icloud-status-unsupported = iCloud Passwords is not supported on this operating system.
flash-icloud-status-unavailable = iCloud Passwords is unavailable. Check Apple’s password software, then try unlocking again.
flash-icloud-status-disconnected = iCloud Passwords is not connected. Choose Unlock to connect.
flash-icloud-status-connecting = Connecting to iCloud Passwords…
flash-icloud-status-locked = iCloud Passwords is locked. Unlock it to use passwords and verification codes on websites.
flash-icloud-status-pairing = Waiting for approval from Apple’s password software…
flash-icloud-status-ready = iCloud Passwords is unlocked and ready to use on websites.

flash-icloud-status-checking-label =
    .label = Checking connection…
flash-icloud-status-disabled-label =
    .label = Off
flash-icloud-status-unsupported-label =
    .label = Unavailable
flash-icloud-status-unavailable-label =
    .label = Unavailable
flash-icloud-status-disconnected-label =
    .label = Not connected
flash-icloud-status-connecting-label =
    .label = Connecting…
flash-icloud-status-locked-label =
    .label = Locked
flash-icloud-status-pairing-label =
    .label = Waiting for approval…
flash-icloud-status-ready-label =
    .label = Connected

flash-icloud-error-status = Could not check iCloud Passwords. Check Apple’s password software, then reopen this page or try unlocking again.
flash-icloud-error-enabled = Could not change the iCloud Passwords connection setting. Try again.
flash-icloud-error-unlock = iCloud Passwords was not unlocked. Check that Apple’s password software is available and Flash is approved, then try again.
flash-icloud-error-lock = Could not lock the iCloud Passwords connection. Turn off Use iCloud Passwords to disconnect, or try locking again.
flash-icloud-error-manager = Could not open Apple’s password manager. Open it from your operating system instead.
flash-icloud-error-preference = Could not save this iCloud Passwords setting. Check whether your organization manages this setting, then try again.
flash-icloud-error-settings = Could not open iCloud Passwords settings. Open Settings and choose Passwords & Autofill.

flash-icloud-error-status-message =
    .message = { flash-icloud-error-status }
flash-icloud-error-enabled-message =
    .message = { flash-icloud-error-enabled }
flash-icloud-error-unlock-message =
    .message = { flash-icloud-error-unlock }
flash-icloud-error-lock-message =
    .message = { flash-icloud-error-lock }
flash-icloud-error-manager-message =
    .message = { flash-icloud-error-manager }
flash-icloud-error-preference-message =
    .message = { flash-icloud-error-preference }
