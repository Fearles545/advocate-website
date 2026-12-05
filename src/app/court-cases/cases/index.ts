export type {
  CourtCase,
  CourtCaseSeoOverrides,
  FaqItem,
} from './court-case.model';
export { COURT_CASE_FAQ } from './court-case.model';
export type { DecisionCategorySlug } from './decision-categories';
export {
  DECISION_CATEGORIES,
  isDecisionCategorySlug,
} from './decision-categories';

import { CourtCase } from './court-case.model';
import { case_582_867_21 } from './582-867-21-case';
import { case_420_14018_25 } from './420-14018-25-case';
import { case_420_14489_25 } from './420-14489-25-case';
import { case_200_5966_25 } from './200-5966-25-case';
import { case_200_7851_25 } from './200-7851-25-case';
import { case_420_22036_25 } from './420-22036-25-case';
import { case_500_5783_25 } from './500-5783-25-case';
import { case_420_14018_25_appeal } from './420-14018-25-case-appeal';
import { case_280_9134_25 } from './280-9134-25-case';
import { case_420_14018_25_cassation } from './420-14018-25-case-cassation';
import { case_300_6563_25 } from './300-6563-25-case';
import { case_420_14489_25_appeal } from './420-14489-25-case-appeal';
import { case_500_5783_25_appeal } from './500-5783-25-case-appeal';
import { case_520_26392_25 } from './520-26392-25-case';
import { case_520_30296_25 } from './520-30296-25-case';
import { case_460_12796_25 } from './460-12796-25-case';
import { case_200_7851_25_appeal } from './200-7851-25-case-appeal';
import { case_520_30296_25_additional } from './520-30296-25-case-additional';
import { case_280_9134_25_appeal } from './280-9134-25-case-appeal';
import { case_560_8236_26 } from './560-8236-26-case';
import { case_480_3424_26 } from './480-3424-26-case';
import { case_380_9255_26 } from './380-9255-26-case';
import { case_480_3424_26_correction } from './480-3424-26-case-correction';
import { case_560_12529_26 } from './560-12529-26-case';
import { case_420_11457_26 } from './420-11457-26-case';
import { case_300_2859_26 } from './300-2859-26-case';
import { case_160_14195_26 } from './160-14195-26-case';
import { case_520_31642_26 } from './520-31642-26-case';
import { case_160_14195_26_appeal } from './160-14195-26-case-appeal';
import { case_520_30799_25 } from './520-30799-25-case';
import { case_380_9255_26_appeal } from './380-9255-26-case-appeal';
import { case_460_12796_25_appeal } from './460-12796-25-case-appeal';
import { case_520_14841_26 } from './520-14841-26-case';
import { case_560_8236_26_appeal } from './560-8236-26-case-appeal';
import { case_300_2859_26_appeal } from './300-2859-26-case-appeal';
import { case_560_15323_26 } from './560-15323-26-case';
import { case_380_18147_26 } from './380-18147-26-case';
import { case_200_5033_25 } from './200-5033-25-case';
import { case_200_5033_25_appeal } from './200-5033-25-case-appeal';
import { case_300_7814_26 } from './300-7814-26-case';

/**
 * All court cases data.
 * Sorted by date (newest first).
 */
export const courtCases: CourtCase[] = [
  case_582_867_21,
  case_420_14018_25,
  case_420_14489_25,
  case_420_14018_25_appeal,
  case_420_14018_25_cassation,
  case_200_5966_25,
  case_200_7851_25,
  case_420_22036_25,
  case_500_5783_25,
  case_280_9134_25,
  case_300_6563_25,
  case_420_14489_25_appeal,
  case_500_5783_25_appeal,
  case_520_26392_25,
  case_520_30296_25,
  case_460_12796_25,
  case_200_7851_25_appeal,
  case_520_30296_25_additional,
  case_280_9134_25_appeal,
  case_560_8236_26,
  case_480_3424_26,
  case_380_9255_26,
  case_480_3424_26_correction,
  case_560_12529_26,
  case_420_11457_26,
  case_300_2859_26,
  case_160_14195_26,
  case_380_9255_26_appeal,
  case_460_12796_25_appeal,
  case_520_14841_26,
  case_560_8236_26_appeal,
  case_300_2859_26_appeal,
  case_560_15323_26,
  case_520_31642_26,
  case_160_14195_26_appeal,
  case_520_30799_25,
  case_380_18147_26,
  case_200_5033_25,
  case_200_5033_25_appeal,
  case_300_7814_26,
].sort((a, b) => b.date.localeCompare(a.date));

/**
 * Find a court case by its slug.
 */
export function findBySlug(slug: string): CourtCase | undefined {
  return courtCases.find((c) => c.slug === slug);
}

/**
 * Get related court cases by slugs.
 */
export function getRelatedCases(slugs: string[]): CourtCase[] {
  return slugs
    .map((slug) => findBySlug(slug))
    .filter((c): c is CourtCase => c !== undefined);
}
