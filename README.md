# Postman Bulk Datetime Update (practice setup)

Updates `data.datetime` to today's date (`YYYY-MM-DD`) for a list of member IDs, one at a time, using the Postman Collection Runner. No data file needed.

**Flow:** `GET {{baseUrl}}/exampleService/v2/{uuid}` → change `data.datetime` to today → `PUT` the whole record back → next ID.

## Files

| File | What it is |
|---|---|
| `Bulk_Datetime_Update.postman_collection.json` | The Postman collection. Import it into Postman. |
| `mock-server.js` | A small fake API for practice. Runs on your own computer. |

## Practice run

1. Install [Node.js](https://nodejs.org).
2. In a terminal, in this folder: `node mock-server.js` (leave it open).
3. In the Postman desktop app: **Import** → choose the collection file.
4. Collection → **Variables** tab: set `idList` (member IDs, comma-separated). Save.
5. Open the **Collection Runner**, set Iterations to **1**, click **Run**.
6. Check results: Postman Console (old date → new date), or open `http://localhost:3000/exampleService/v2/<uuid>`.

To reset the practice data, stop the server (Ctrl+C) and start it again.

## Using it on a real API

- Set `baseUrl` to the real host only, e.g. `https://api.example.com` (no trailing slash).
- Add authentication at the collection level (Authorization tab), using an environment variable for the token.
- Test with **one** ID in a test environment first.

## Guardrails built in

- Leftover body is wiped before every member.
- Run stops if a GET fails or returns a different member than requested.
- PUT is cancelled unless the body's `id` matches the ID in the URL.
- Run stops on the first failed PUT.
- Member data lives only in run-only variables and is gone when the run ends.

The scripts in each request are commented step by step (Steps 1–17).

## Do not commit

- Real tokens, passwords, or API keys
- Real server addresses or member IDs
- Exported Postman environments or Runner results