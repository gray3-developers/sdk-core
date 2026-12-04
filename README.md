# @gray3/core

Chain catalog, capability metadata, and the shared error type for the Gray SDKs
([`@gray3/client`](https://www.npmjs.com/package/@gray3/client),
[`@gray3/cloud`](https://www.npmjs.com/package/@gray3/cloud),
[`@gray3/keystore`](https://www.npmjs.com/package/@gray3/keystore)).

- 151 chains: 108 mainnets and 43 testnets across 22 families (117 EVM chains)
- Per-chain capability lanes (portfolio, activity, NFTs, DeFi, swap, send)
- Custom EVM chain definitions with validation
- `GrayError`, a typed error with stable codes and HTTP statuses

Full documentation: <https://docs.gray3.io> · this package: <https://docs.gray3.io/sdks/core/catalog>

## Install

```sh
npm install @gray3/core
```

No runtime dependencies. You rarely install it directly: `@gray3/client`, `@gray3/cloud` and `@gray3/keystore` already depend on it and npm installs it with them. Add it yourself only to use the chain catalog or `GrayError` on its own.

ESM only.

## Platforms

Pure TypeScript with no Node.js builtins and no runtime dependencies: the same
build runs on Node.js 20+, Deno, Bun, edge workers, browsers (Vite, Next.js
client components, Chrome extensions) and React Native / Expo (Hermes). No
polyfills, Metro or bundler configuration are needed. Per-family platform
support for derivation and signing is reported by `@gray3/client`'s
`getPlatformSupport()`.

## Usage

```ts
import {
  getChain,
  listChains,
  isGrayChainId,
  isTestnetChain,
  getMainnetSibling,
  NUMERIC_CHAIN_IDS,
} from "@gray3/core";

const eth = getChain("ethereum");
eth.family; // "evm"
eth.portfolio; // "okx_then_alchemy"

listChains().filter((c) => c.family === "evm" && !isTestnetChain(c.id));
getMainnetSibling("ethereum-sepolia"); // "ethereum"
NUMERIC_CHAIN_IDS.base; // 8453
```

### Testnets

Testnets are separate chain ids (`ethereum-sepolia`, `solana-devnet`, …), not a
`network` flag. `TESTNET_CHAIN_IDS`, `isTestnetChain`, `getMainnetSibling` and
`getTestnetSibling` map between them.

### Custom chains

```ts
import { assertCustomChain, CustomChainRegistry } from "@gray3/core";

const registry = new CustomChainRegistry([
  {
    id: "my-fork",
    name: "My Fork",
    family: "evm",
    native: { symbol: "F", name: "Fork", decimals: 18 },
    explorer: { url: "https://explorer.example.com" },
    rpcUrl: "https://rpc.example.com",
    evmChainId: 14601,
  },
]);
```

Only the `evm` family is supported. `rpcUrl` must use `https://` (`http://` is
allowed only for `localhost` / `127.0.0.1`); `explorer.url` must use `https://`.
Error messages show only the URL origin (`redactUrl`), because RPC URLs often
carry API keys.

### Errors

```ts
import { GrayError, isGrayError, httpStatusForGrayError } from "@gray3/core";

try {
  /* … */
} catch (err) {
  if (isGrayError(err) && err.code === "plan_chain_denied") {
    /* … */
  }
}
```

| Code | HTTP | Meaning |
|------|------|---------|
| `invalid_argument` | 400 | Bad input, or a prepared transaction rejected by the signer |
| `unsupported_capability` | 400 | Chain or family does not support the operation |
| `unauthorized` | 401 | Missing/invalid credentials, wrong keystore password, locked wallet |
| `credits_exhausted` | 402 | Project has no Gray Credits left |
| `card_required` | 402 | Free plan has no card on file, so credits cannot be spent |
| `forbidden` | 403 | Operation not allowed (e.g. Monero daemon method blocked by the proxy) |
| `plan_chain_denied` | 403 | Chain not included in the project plan |
| `plan_feature_denied` | 403 | Feature not included in the project plan |
| `not_found` | 404 | Unknown resource |
| `conflict` | 409 | Duplicate wallet / key / address |
| `needs_wallet_sync` | 409 | Wallet must be synced before this call |
| `rate_limit_exceeded` | 429 | Too many requests |
| `not_implemented` | 501 | Endpoint exists but is not available yet |
| `provider_unavailable` | 503 | Upstream provider unreachable (retryable) |

Unknown codes default to 400. See `src/errors/gray-error.ts` for the full list.

## Capability lanes

| Field | Values | Meaning |
|-------|--------|---------|
| `portfolio` / `activity` | `okx_then_alchemy` · `okx` · `alchemy` · `utxo` · `unsupported` | Data provider order; `utxo` is native balance only |
| `nfts` | `alchemy` · `alchemy_partial` · `unsupported` | NFT lane; never multi-chain |
| `defi` | `okx` · `unsupported` | DeFi positions |
| `swap` | `lifi` · `unsupported` | Swap / bridge routing |
| `send` | `full` · `partial` · `unsupported` | Prepare / broadcast readiness |

Portfolio, activity and DeFi positions can be queried across chains in one call;
NFTs, prepare, broadcast and gas are single-chain. `PLAN_CHAIN_ALLOWLISTS`
lists the chains included in the free / starter / pro plans.

## Documentation

- [Chain catalog](https://docs.gray3.io/sdks/core/catalog)
- [Capabilities](https://docs.gray3.io/sdks/core/capabilities)
- [GrayError](https://docs.gray3.io/sdks/core/gray-error)
- [Chain ids and capability matrix](https://docs.gray3.io/sdks/chains/chain-ids)
- [Testnet ids](https://docs.gray3.io/sdks/chains/testnet-ids)

Questions or bugs: <https://console.gray3.io> → Support.

## License

MIT — see [LICENSE](./LICENSE).
