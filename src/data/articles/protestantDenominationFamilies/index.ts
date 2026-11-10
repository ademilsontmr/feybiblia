import type { ProtestantArticle } from "../../articleTypes";
import { DENOM_BATCH_1 } from "./batch1";
import { DENOM_BATCH_2 } from "./batch2";
import { DENOM_BATCH_3 } from "./batch3";
import { DENOM_BATCH_4 } from "./batch4";
import { DENOM_BATCH_5 } from "./batch5";
import { toFamilyArticle } from "./helpers";

const SPECS = [...DENOM_BATCH_1, ...DENOM_BATCH_2, ...DENOM_BATCH_3, ...DENOM_BATCH_4, ...DENOM_BATCH_5];

export const protestantDenominationFamilyArticles: ProtestantArticle[] = SPECS.map(toFamilyArticle);
