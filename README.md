# brevo-effect

An Effect client for the [Brevo API](https://developers.brevo.com), generated from Brevo's OpenAPI specs.

```sh
npm install effect "https://codeload.github.com/triargos/brevo-effect/tar.gz/<commit>"
```

```ts
import { Effect, Layer } from 'effect'
import { FetchHttpClient } from 'effect/http'
import { Brevo } from 'brevo-effect'
import { EmailApi } from 'brevo-effect/email-api'

const program = Effect.gen(function* () {
  const brevo = yield* Brevo.make(EmailApi)
  return yield* brevo.transactionalEmails.sendTransacEmail({
    payload: {
      sender: { email: 'shop@example.com' },
      to: [{ email: 'ada@example.com' }],
      subject: 'Hello',
      textContent: 'Hi',
    },
  })
}).pipe(
  Effect.catchReason('BrevoError', 'InsufficientCredits', (reason) => Effect.logError(reason.message)),
)

// Reads BREVO_API_KEY
const BrevoLayer = Brevo.layerConfig.pipe(Layer.provide(FetchHttpClient.layer))

Effect.runPromise(program.pipe(Effect.provide(BrevoLayer)))
```

Each file in `src/generated` is one API, imported by its file name.

Responses are decoded strictly. A `SchemaError` can mean that Brevo accepted the request but its response differs from the spec, so do not retry a write because of one.

## Regenerate

```sh
npm run generate:latest   # download Brevo's specs and generate
npm run generate          # generate from the specs in spec/
npm run build             # update dist
```

Commit `dist`: installs from codeload do not run a build. Corrections to Brevo's specs belong in `scripts/refine.ts`.
