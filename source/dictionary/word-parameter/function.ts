//

import type {WordMatch} from "./type";


export function calcWordMatchPriority(matches: ReadonlyArray<WordMatch>): number {
  return (matches.some((match) => match.kind === "direct")) ? 0 : 1;
}
