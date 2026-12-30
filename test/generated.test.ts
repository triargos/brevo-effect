import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { Effect, Layer, Redacted } from 'effect'
import { HttpClient } from 'effect/http'
import { HttpApi } from 'effect/http-api'
import { Brevo } from '../src/index.ts'

const layer = Brevo.layer({ apiKey: Redacted.make('secret') }).pipe(
  Layer.provide(Layer.succeed(HttpClient.HttpClient, HttpClient.make(() => Effect.die('offline')))),
)

for (const file of readdirSync('src/generated')) {
  test(`${file} has a method for every operation in its spec`, async () => {
    const module = await import(`../src/generated/${file}`)
    const api = Object.values(module).find(HttpApi.isHttpApi) as HttpApi.HttpApi<string, any>
    const client = await Effect.runPromise(Brevo.make(api).pipe(Effect.provide(layer)))
    const methods = Object.entries(client).flatMap(([group, endpoints]) =>
      Object.keys(endpoints as object).map((endpoint) => `${group}_${endpoint}`),
    )
    const spec = JSON.parse(readFileSync(`spec/${file.replace('.ts', '.json')}`, 'utf8'))
    const operations = Object.values<any>(spec.paths).flatMap((path) =>
      Object.values<any>(path).flatMap((operation) => operation.operationId ?? []),
    )
    assert.deepEqual(methods.sort(), operations.sort())
  })
}
