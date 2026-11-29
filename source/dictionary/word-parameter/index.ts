//

import type {ExactWordParameter} from "./exact";
import type {NormalWordParameter} from "./normal";

export * from "./type";
export * from "./exact";
export * from "./normal";

export type WordParameter = NormalWordParameter | ExactWordParameter;