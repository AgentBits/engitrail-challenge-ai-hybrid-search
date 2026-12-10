import { expect, it } from "vitest";
import { Bm25Index, tokenise } from "../../../src/bm25";
import { loadDocs, loadQueries } from "../../../src/data";
import { compareMethods } from "../../../src/evaluate";
import { reciprocalRankFusion } from "../../../src/fusion";

it("tokenises into lower-case words without stopwords", () => {
  expect(tokenise("ERR-4410 on the Printer")).toEqual(["err", "4410", "printer"]);
});

it("ranks the document with the rare keyword first", () => {
  const index = new Bm25Index([
    { id: "a", text: "printer paper jam" },
    { id: "b", text: "printer error ERR-4410" },
    { id: "c", text: "email quota" },
  ]);
  expect(index.search("ERR-4410", 5).map((h) => h.id)).toEqual(["b"]);
});

it("fuses two rankings, rewarding documents both agree on", () => {
  const fused = reciprocalRankFusion([
    ["x", "y", "z"],
    ["y", "w"],
  ]);
  expect(fused[0].id).toBe("y");
});

it("finds more relevant documents with hybrid search than with either alone", () => {
  const docs = loadDocs();
  const result = compareMethods(loadQueries(), docs, new Bm25Index(docs));
  expect(result.hybrid).toBeGreaterThan(result.keyword);
  expect(result.hybrid).toBeGreaterThan(result.vector);
});
