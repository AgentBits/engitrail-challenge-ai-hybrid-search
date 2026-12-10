import { expect, it } from "vitest";
import { loadDocs, loadQueries, vectorSearch } from "../src/data";

it("ships documents and labelled queries, and a working vector search", () => {
  const docs = loadDocs();
  const ids = new Set(docs.map((d) => d.id));
  expect(ids.size).toBe(docs.length);
  for (const q of loadQueries()) {
    expect(q.relevant.length).toBeGreaterThan(0);
    for (const id of q.relevant) expect(ids.has(id)).toBe(true);
  }
  const top = vectorSearch(docs, docs[3].embedding, 1);
  expect(top[0].id).toBe(docs[3].id);
});
