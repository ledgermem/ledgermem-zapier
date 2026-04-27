# LedgerMem for Zapier

Connect [LedgerMem](https://proofly.dev) — long-term memory for AI agents — to 7,000+ Zapier apps.

Built on the Zapier Platform CLI (`zapier-platform-core@15.x`). This repository is the source of the LedgerMem private/public Zapier app.

## Install

```bash
git clone git@github.com:ledgermem/ledgermem-zapier.git
cd ledgermem-zapier
npm install
npm test
```

## Register & push

```bash
npm install -g zapier-platform-cli
zapier login
zapier register "LedgerMem"           # writes the app id to .zapierapprc
zapier push                            # uploads the current version to Zapier
zapier promote 0.1.0                   # promote private → public after review
```

Use `cp .zapierapprc.example .zapierapprc` and replace the `id` with the value `zapier register` prints.

## Authentication

Custom-auth with two fields, sent on every request as headers:

| Field         | Header              | How to get it                          |
| ------------- | ------------------- | -------------------------------------- |
| API Key       | `Authorization: Bearer <key>` | proofly.dev → Settings → API Keys |
| Workspace ID  | `x-workspace-id`    | proofly.dev → Workspace settings       |

The auth `test` calls `POST /v1/search` with `{query: "test", limit: 1}` to confirm credentials.

## Triggers

| Key          | Type    | Description                                                        |
| ------------ | ------- | ------------------------------------------------------------------ |
| `new_memory` | polling | Fires when a new memory is added — polls `GET /v1/memories?limit=25` and dedupes by `id`. |

## Actions (Creates)

| Key             | Endpoint                          | Description                      |
| --------------- | --------------------------------- | -------------------------------- |
| `add_memory`    | `POST /v1/memories`               | Store a memory.                  |
| `search_memory` | `POST /v1/search`                 | Semantic search; returns hits[]. |
| `update_memory` | `PATCH /v1/memories/:id`          | Update content or metadata.      |
| `delete_memory` | `DELETE /v1/memories/:id`         | Permanently delete a memory.     |

## Tests

```bash
npm test
```

Tests use `nock` to intercept HTTP and `zapier-platform-core/test` for the app harness — no live API calls.

## License

MIT — see `LICENSE`.
