import {
  LocalCarRepository, LocalInquiryRepository, LocalPartRepository, LocalSettingsRepository, LocalShopperStateRepository,
} from "./local-repositories";

/**
 * Composition root. Swap these for API-backed adapters (e.g. ApiCarRepository)
 * when a backend exists. See README "Future backend integration".
 */
export const repos = {
  cars: new LocalCarRepository(),
  parts: new LocalPartRepository(),
  inquiries: new LocalInquiryRepository(),
  settings: new LocalSettingsRepository(),
  shopper: new LocalShopperStateRepository(),
};
