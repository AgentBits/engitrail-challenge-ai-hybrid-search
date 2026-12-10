// The help-desk knowledge base and the labelled queries: made up.
import { readFileSync } from "node:fs";

export interface Doc {
  id: string;
  text: string;
  /** 8 numbers; similar meanings point the same way. */
  embedding: number[];
}

export interface LabelledQuery {
  query: string;
  embedding: number[];
  /** The ids of the documents a person marked as answering the query. */
  relevant: string[];
}

export const loadDocs = (): Doc[] =>
  (
    JSON.parse(readFileSync(new URL("../data/docs.json", import.meta.url), "utf8")) as {
      documents: Doc[];
    }
  ).documents;

export const loadQueries = (): LabelledQuery[] =>
  JSON.parse(readFileSync(new URL("../data/queries.json", import.meta.url), "utf8"));

/** A ranked result. */
export interface Hit {
  id: string;
  score: number;
}

/** Highest score first; equal scores by id in plain string order. */
export const byScoreThenId = (a: Hit, b: Hit) =>
  b.score - a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** Cosine similarity. Already built. */
export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return na === 0 || nb === 0 ? 0 : dot / Math.sqrt(na * nb);
}

/** Meaning search: every document by cosine with the query's embedding, first `limit`. Built. */
export function vectorSearch(docs: Doc[], embedding: number[], limit: number): Hit[] {
  return docs
    .map((d) => ({ id: d.id, score: cosine(embedding, d.embedding) }))
    .sort(byScoreThenId)
    .slice(0, Math.max(0, limit));
}
