import { NodeRuntime, NodeServices } from '@effect/platform-node'
import * as OpenApiGenerator from '@effect/openapi-generator/OpenApiGenerator'
import { Console, Effect, FileSystem, Layer, Schema } from 'effect'
import { Command, Flag } from 'effect/cli'
import { FetchHttpClient, HttpClient } from 'effect/http'
import { refineSchema, refineSpec } from './refine.ts'

const index = 'https://developers.brevo.com/openapi.json'
const specDirectory = 'spec'
const outputDirectory = 'src/generated'

const parseSpec = Schema.decodeUnknownEffect(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.Any)),
)

const pascalCase = (name: string) =>
  name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase())

const downloadSpecs = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  const client = HttpClient.filterStatusOk(yield* HttpClient.HttpClient)
  const page = yield* client.get(index).pipe(Effect.flatMap((response) => response.text))
  const files = [...page.matchAll(/href="(openapi\/([\w-]+\.json))"/g)]
  if (files.length === 0) return yield* Effect.die(`No specs are linked on ${index}`)

  const specs = yield* Effect.forEach(
    files,
    ([, path, file]) =>
      client.get(new URL(path!, index)).pipe(
        Effect.flatMap((response) => response.text),
        Effect.tap(parseSpec),
        Effect.map((text) => ({ file: file!, text })),
      ),
    { concurrency: 5 },
  )
  yield* fs.remove(specDirectory, { recursive: true, force: true })
  yield* fs.makeDirectory(specDirectory)
  yield* Effect.forEach(specs, ({ file, text }) =>
    fs.writeFileString(`${specDirectory}/${file}`, text),
  )
})

const generateApi = Effect.fn('generateApi')(function* (area: string) {
  const fs = yield* FileSystem.FileSystem
  const generator = yield* OpenApiGenerator.OpenApiGenerator
  const spec = yield* fs
    .readFileString(`${specDirectory}/${area}.json`)
    .pipe(Effect.flatMap(parseSpec))

  const warnings: Array<OpenApiGenerator.OpenApiGeneratorWarning> = []
  const source = yield* generator.generate(refineSpec(spec) as never, {
    name: pascalCase(area),
    format: 'httpapi',
    closeObjects: true,
    onEnter: refineSchema,
    onWarning: (warning) => warnings.push(warning),
  })
  yield* Effect.forEach(warnings, (warning) =>
    Console.warn(`${area}: ${OpenApiGenerator.formatWarning(warning)}`),
  )
  return { path: `${outputDirectory}/${area}.ts`, source }
})

const generate = Effect.fn('generate')(function* ({ latest }: { readonly latest: boolean }) {
  const fs = yield* FileSystem.FileSystem
  if (latest) yield* downloadSpecs

  const files = (yield* fs.readDirectory(specDirectory)).sort()
  const apis = yield* Effect.forEach(files, (file) => generateApi(file.replace('.json', '')))

  yield* fs.remove(outputDirectory, { recursive: true, force: true })
  yield* fs.makeDirectory(outputDirectory, { recursive: true })
  yield* Effect.forEach(apis, ({ path, source }) => fs.writeFileString(path, source))
  yield* Console.log(`Generated ${apis.length} APIs`)
})

const command = Command.make(
  'generate',
  {
    latest: Flag.Boolean('latest').pipe(
      Flag.withDescription('Download the specs first'),
      Flag.withDefault(false),
    ),
  },
  generate,
)

Command.run(command, { version: '0.1.0' }).pipe(
  Effect.provide(
    Layer.mergeAll(
      NodeServices.layer,
      FetchHttpClient.layer,
      OpenApiGenerator.layerTransformerSchema,
    ),
  ),
  NodeRuntime.runMain,
)
