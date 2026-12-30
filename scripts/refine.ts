import type { JsonSchema } from 'effect'

type Json = Record<string, any>

const methods = ['get', 'post', 'put', 'patch', 'delete']

const refineOperation = (operation: Json) => {
  const { security, description, ...rest } = operation
  const group = operation.tags[0]
  const prefix = `${group}_`
  if (!operation.operationId.startsWith(prefix)) {
    throw new Error(`Expected ${operation.operationId} to start with ${prefix}`)
  }
  return {
    ...rest,
    operationId: `${group}.${operation.operationId.slice(prefix.length)}`,
    responses: Object.fromEntries(
      Object.entries(operation.responses).filter(([status]) => status.startsWith('2')),
    ),
    // Brevo marks every body as optional, including the one of sendTransacEmail.
    ...(operation.requestBody && { requestBody: { ...operation.requestBody, required: true } }),
  }
}

export const refineSpec = (spec: Json): Json => ({
  ...spec,
  paths: Object.fromEntries(
    Object.entries<Json>(spec.paths).map(([path, item]) => [
      path,
      Object.fromEntries(
        Object.entries(item).map(([key, value]) => [
          key,
          methods.includes(key) ? refineOperation(value) : value,
        ]),
      ),
    ]),
  ),
})

export const refineSchema = (schema: JsonSchema.JsonSchema): JsonSchema.JsonSchema => {
  const { title, description, example, examples, ...rest } = schema
  return rest
}
