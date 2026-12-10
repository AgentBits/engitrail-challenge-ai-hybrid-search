// Keyword search with BM25: rare words that appear in a short document count the most.
import type { Hit } from "./data.ts";

/** Words too common to help a search. */
export const STOPWORDS: ReadonlySet<string> = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "does",
  "for",
  "from",
  "has",
  "have",
  "how",
  "i",
  "if",
  "in",
  "is",
  "it",
  "its",
  "my",
  "of",
  "on",
  "or",
  "our",
  "so",
  "that",
  "the",
  "this",
  "to",
  "was",
  "we",
  "what",
  "when",
  "where",
  "which",
  "why",
  "will",
  "with",
  "you",
  "your",
]);

/** Lower-case runs of a-z and 0-9, without STOPWORDS. "ERR-4410 on the Printer" is ["err", "4410", "printer"]. */
export function tokenise(text: string): string[] {
  // TODO
  void text;
  throw new Error("tokenise isn't built yet");
}

export interface Bm25Options {
  /** Default 1.2. */
  k1?: number;
  /** Default 0.75. */
  b?: number;
}

/**
 * For N documents with average length avgdl (in tokens), a document d of length |d|, and each
 * distinct query token t that appears in d tf times, in df documents:
 *   idf(t)   = ln(1 + (N - df + 0.5) / (df + 0.5))
 *   score(d) = sum over t of idf(t) * tf * (k1 + 1) / (tf + k1 * (1 - b + b * |d| / avgdl))
 */
export class Bm25Index {
  constructor(docs: Array<{ id: string; text: string }>, options: Bm25Options = {}) {
    // TODO
    void docs;
    void options;
    throw new Error("Bm25Index isn't built yet");
  }

  /** The BM25 score of one document for the query (0 if it shares no token, or isn't indexed). */
  score(query: string, id: string): number {
    // TODO
    void query;
    void id;
    throw new Error("score isn't built yet");
  }

  /** Documents scoring above 0, highest first (ties by id), first `limit`. */
  search(query: string, limit: number): Hit[] {
    // TODO
    void query;
    void limit;
    throw new Error("search isn't built yet");
  }
}
