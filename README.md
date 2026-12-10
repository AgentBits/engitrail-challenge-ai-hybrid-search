# EngiTrail AI challenge: Hybrid search

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

The help desk at Copperline moved its knowledge base to vector search, and complaints doubled.
Searching "printer error ERR-4410" no longer finds the fault table that lists ERR-4410, because an
embedding barely notices an error code. The old keyword search had the opposite problem: "Wi-Fi
drops" never found the article that says "wireless connection keeps disconnecting".

Use both. Build:

- `src/bm25.ts`: a tokeniser and a BM25 keyword index.
- `src/fusion.ts`: reciprocal rank fusion (RRF), which merges two rankings by rank rather than by
  score, and `hybridSearch`, which fuses BM25 and vector search.
- `src/evaluate.ts`: recall@k, and a comparison of the three methods on the labelled queries.

`src/data.ts` has the made-up documents and queries (with 8-number embeddings) and a ready-made
`vectorSearch`. Prove that hybrid search finds more of the relevant documents in its top 5 than
either method alone.

## Constraints

- No new dependencies.
- Follow the BM25 and RRF formulas in the comments exactly. The defaults are `k1 = 1.2`,
  `b = 0.75` and an RRF constant of 60.
- Rankings are sorted by score, highest first, with ties broken by id. Keyword search returns only
  documents that score above 0.
- Keep the exported names and types unchanged.

## Done means

- `tokenise` lower-cases text, splits on anything but letters and digits, and drops `STOPWORDS`.
- `Bm25Index.score` follows the formula (each distinct query word counted once) and honours `k1`
  and `b`. `search` returns matching documents only, best first, up to the limit.
- `reciprocalRankFusion` sums `1 / (k + rank)` over the lists, and an id repeated in one list counts
  only once, at its best rank.
- `hybridSearch` fuses the top `depth` of each method and returns `limit` results.
- `recallAtK` counts each relevant document once and throws a `RangeError` for an empty relevant
  list or a `k` below 1. On the provided queries, hybrid recall@5 beats keyword and vector alone.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the search
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
