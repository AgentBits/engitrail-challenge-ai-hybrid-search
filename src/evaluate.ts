// Prove it: how many of the relevant documents does each method find in its top k?
import type { Bm25Index } from "./bm25.ts";
import type { Doc, LabelledQuery } from "./data.ts";

/**
 * The share of `relevant` found in the first k of `retrieved` (each relevant id counted once).
 * Throws a RangeError when `relevant` is empty or k is less than 1.
 */
export function recallAtK(retrieved: string[], relevant: string[], k: number): number {
  // TODO
  void retrieved;
  void relevant;
  void k;
  throw new Error("recallAtK isn't built yet");
}

export interface Comparison {
  /** Mean recall@k over the queries for each method. */
  keyword: number;
  vector: number;
  hybrid: number;
}

/**
 * Mean recall@k (default 5) over `queries` for keyword search (bm25.search), vector search
 * (vectorSearch) and hybridSearch (with its defaults and limit k).
 */
export function compareMethods(
  queries: LabelledQuery[],
  docs: Doc[],
  bm25: Bm25Index,
  k = 5,
): Comparison {
  // TODO
  void queries;
  void docs;
  void bm25;
  void k;
  throw new Error("compareMethods isn't built yet");
}
