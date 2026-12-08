import type { Fetcher } from "@family/data";
import { desnzFactors, dietModel } from "./manual";
import { emberGrid, owidConsumption, owidCo2, owidFood } from "./owid";
import { wbEdgar } from "./wb-edgar";

export const FETCHERS: readonly Fetcher[] = [owidCo2, owidConsumption, emberGrid, owidFood, wbEdgar, desnzFactors, dietModel];
