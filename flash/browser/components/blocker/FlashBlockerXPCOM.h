/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

#ifndef flash_blocker_xpcom_h
#define flash_blocker_xpcom_h

#include "mozilla/ContentClassifierEngine.h"
#include "mozilla/ContentClassifierService.h"
#include "mozilla/RefPtr.h"
#include "nsCOMPtr.h"
#include "nsIContentPolicy.h"
#include "nsISupportsImpl.h"
#include "nsIFlashBlocker.h"

extern "C" nsresult flash_blocker_xpcom_constructor(REFNSIID aIID,
                                                       void** aResult);

class FlashBlockerRequest final : public nsIFlashBlockerRequest {
 public:
  NS_DECL_THREADSAFE_ISUPPORTS
  NS_DECL_NSIFLASHBLOCKERREQUEST

  FlashBlockerRequest(RefPtr<mozilla::ContentClassifierService> aService,
                         mozilla::AdBlockingRequestSnapshot aRequest)
      : mService(std::move(aService)), mRequest(std::move(aRequest)) {}

 private:
  ~FlashBlockerRequest() = default;
  const RefPtr<mozilla::ContentClassifierService> mService;
  const mozilla::AdBlockingRequestSnapshot mRequest;
};

/**
 * Content policy that checks every resource load against the blocker,
 * including loads served from internal caches, using the shared native policy.
 */
class FlashBlockerContentPolicy final : public nsIContentPolicy {
 public:
  NS_DECL_ISUPPORTS
  NS_DECL_NSICONTENTPOLICY

  FlashBlockerContentPolicy();

 private:
  ~FlashBlockerContentPolicy();
};

/**
 * Implements nsIFlashBlockerEngine through the shared native engine,
 * bridging JS callers and the Rust adblock engine.
 */
class FlashBlockerXPCOM final : public nsIFlashBlockerEngine {
 public:
  NS_DECL_ISUPPORTS
  NS_DECL_NSIFLASHBLOCKERENGINE

  FlashBlockerXPCOM();

 private:
  ~FlashBlockerXPCOM();

  nsresult Capture(mozilla::AdBlockingRequestSnapshot aRequest,
                   nsIFlashBlockerRequest** aResult);

  RefPtr<mozilla::ContentClassifierEngine> mEngine;
  uint64_t mPublishedGeneration = 0;
};

#endif  // flash_blocker_xpcom_h
