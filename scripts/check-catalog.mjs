import assert from "node:assert/strict";
import {
  CHAIN_ENTRIES,
  GRAY_CHAIN_IDS,
  MULTI_RULES,
  PLAN_CHAIN_ALLOWLISTS,
  getChain,
  isGrayChainId,
  isMultiAllowed,
  listMultiAlchemyPopular,
  supportsNft,
} from "../dist/index.js";

assert.equal(CHAIN_ENTRIES.length, GRAY_CHAIN_IDS.length);
assert.ok(CHAIN_ENTRIES.length >= 80, "expected full catalog");

const ids = new Set();
for (const entry of CHAIN_ENTRIES) {
  assert.ok(!ids.has(entry.id), `duplicate chain id: ${entry.id}`);
  ids.add(entry.id);
  assert.equal(isMultiAllowed("nfts"), false);
  if (entry.nfts !== "unsupported") {
    assert.equal(supportsNft(entry.id), true);
  }
  if (entry.family === "utxo") {
    assert.equal(entry.portfolio, "utxo");
    assert.equal(entry.nfts, "unsupported");
    assert.equal(entry.defi, "unsupported");
  }
  assert.ok(getChain(entry.id));
}

assert.equal(MULTI_RULES.nfts, false);
assert.equal(MULTI_RULES.portfolio, true);
assert.ok(isGrayChainId("ethereum"));
assert.equal(isGrayChainId("not-a-chain"), false);

for (const id of PLAN_CHAIN_ALLOWLISTS.free) {
  assert.ok(isGrayChainId(id), `free plan unknown id: ${id}`);
}
for (const id of PLAN_CHAIN_ALLOWLISTS.starter) {
  assert.ok(isGrayChainId(id), `starter plan unknown id: ${id}`);
}
assert.equal(PLAN_CHAIN_ALLOWLISTS.pro.length, CHAIN_ENTRIES.length);
assert.ok(listMultiAlchemyPopular().length > 10);

console.log(
  `@gray3/core catalog ok — ${CHAIN_ENTRIES.length} chains, nft multi=${MULTI_RULES.nfts}`,
);
