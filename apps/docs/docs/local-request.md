# Local request example

Install the pinned Node.js and pnpm versions, then run `pnpm install --frozen-lockfile` from the repository root.

## Run the example

In one terminal, run `pnpm mock`. In another, run `pnpm dev:desktop`.

1. Open **Local example** in the sidebar and select **Send successful request**. The desktop displays HTTP 200 and the mock server's JSON response.
2. Select **Send failing request**. The desktop displays HTTP 503 and a localized error.
3. Switch the language from the selector. The response view updates in the selected language.
4. Stop the mock server and send a request again to see the connection error.

## Configure the local port

The example server listens on loopback. Use `NEOWO_MOCK_PORT` in the root `.env` to change its port for both commands.
