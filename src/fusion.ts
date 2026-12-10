// Merge rankings with reciprocal rank fusion (RRF): good ranks in either list count.
import type { Bm25Index } from "./bm25.ts";
import type { Doc, Hit } from "./data.ts";

/**
 * Each list is ids in rank order (best first; rank 1 is the first). A document's fused score is the
 * sum over the lists it appears in of 1 / (k + rank). Returns every document that appears in any
 * list, highest fused score first, ties by id. An id repeated in one list counts at its best rank.
 */
export function reciprocalRankFusion(lists: string[][], k = 60): Hit[] {
  // TODO
  void lists;
  void k;
  throw new Error("reciprocalRankFusion isn't built yet");
}

export interface HybridOptions {
  /** How many results to return. Default 5. */
  limit?: number;
  /** How many results each method contributes before fusing. Default 20. */
  depth?: number;
  /** The RRF constant. Default 60. */
  rrfK?: number;
}

/**
 * Keyword and meaning together: the top `depth` ids from bm25.search(text) and from
 * vectorSearch(docs, embedding), fused with reciprocalRankFusion, first `limit`.
 */
export function hybridSearch(
  query: { text: string; embedding: number[] },
  docs: Doc[],
  bm25: Bm25Index,
  options: HybridOptions = {},
): Hit[] {
  // TODO
  void query;
  void docs;
  void bm25;
  void options;
  throw new Error("hybridSearch isn't built yet");
}
