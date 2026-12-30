import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Effect, Fiber, Layer, Redacted } from 'effect'
import { HttpClient, HttpClientResponse } from 'effect/http'
import { TestClock } from 'effect/testing'
import { ContactManagement } from '../src/generated/contact-management.ts'
import { EmailApi } from '../src/generated/email-api.ts'
import { Brevo } from '../src/index.ts'

const email = {
  sender: { email: 'shop@example.com' },
  to: [{ email: 'ada@example.com' }],
  subject: 'Hello',
  textContent: 'Hi',
}

const respondWith = (...responses: ReadonlyArray<Response>) => {
  const requests: Array<{ method: string; url: string; apiKey: string | undefined; body: unknown }> = []
  const http = HttpClient.make((request, url) =>
    Effect.sync(() => {
      const body = request.body._tag === 'Uint8Array' ? new TextDecoder().decode(request.body.body) : ''
      requests.push({
        method: request.method,
        url: url.href,
        apiKey: request.headers['api-key'],
        body: body && JSON.parse(body),
      })
      const response = responses[Math.min(requests.length, responses.length) - 1]!
      return HttpClientResponse.fromWeb(request, response.clone())
    }),
  )
  const layer = Brevo.layer({ apiKey: Redacted.make('secret') }).pipe(
    Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
  )
  return { requests, layer }
}

const failure = (status: number, code: string, headers: Record<string, string> = {}) =>
  Response.json({ code, message: 'Refused' }, { status, headers })

const sendEmail = Effect.gen(function* () {
  const brevo = yield* Brevo.make(EmailApi)
  return yield* brevo.transactionalEmails.sendTransacEmail({ payload: email })
})

test('sends an email', async () => {
  const { requests, layer } = respondWith(Response.json({ messageId: '<1@brevo>' }, { status: 201 }))
  const sent = await Effect.runPromise(sendEmail.pipe(Effect.provide(layer)))

  assert.deepEqual(sent, { messageId: '<1@brevo>' })
  assert.deepEqual(requests, [
    { method: 'POST', url: 'https://api.brevo.com/v3/smtp/email', apiKey: 'secret', body: email },
  ])
})

test('a missing contact can be caught by its reason', async () => {
  const { layer } = respondWith(failure(404, 'document_not_found'))
  const contact = await Effect.runPromise(
    Effect.gen(function* () {
      const brevo = yield* Brevo.make(ContactManagement)
      return yield* brevo.contacts.getContactInfo({
        params: { identifier: 'ada@example.com' },
        query: {},
      })
    }).pipe(
      Effect.catchReason('BrevoError', 'NotFound', () => Effect.succeed('nobody')),
      Effect.provide(layer),
    ),
  )
  assert.equal(contact, 'nobody')
})

test('does not send an email twice when Brevo answers 500', async () => {
  const { requests, layer } = respondWith(failure(500, 'internal'))
  const error = await Effect.runPromise(sendEmail.pipe(Effect.flip, Effect.provide(layer)))

  assert.equal(error._tag === 'BrevoError' && error.reason._tag, 'Unavailable')
  assert.equal(requests.length, 1)
})

test('waits for the rate limit to reset', async () => {
  const { requests, layer } = respondWith(
    failure(429, 'too_many_requests', { 'x-sib-ratelimit-reset': '10' }),
    Response.json({ messageId: '<1@brevo>' }, { status: 201 }),
  )
  await Effect.runPromise(
    Effect.gen(function* () {
      const fiber = yield* Effect.forkChild(sendEmail)
      yield* TestClock.adjust('9 seconds')
      assert.equal(requests.length, 1)
      yield* TestClock.adjust('1 second')
      yield* Fiber.join(fiber)
      assert.equal(requests.length, 2)
    }).pipe(Effect.provide(Layer.mergeAll(layer, TestClock.layer()))),
  )
})
