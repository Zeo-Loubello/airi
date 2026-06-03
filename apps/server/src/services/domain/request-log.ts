import type { Database } from '../../libs/db'

import * as schema from '../../schemas/llm-request-log'

export interface RequestLogEntry {
  userId: string
  requestId?: string
  sessionId?: string
  traceId?: string
  source?: string
  operationKind?: string
  provider?: string
  reason?: string
  stream?: boolean
  model: string
  status: number
  durationMs: number
  fluxConsumed: number
  promptTokens?: number
  completionTokens?: number
}

export function createRequestLogService(db: Database) {
  return {
    async logRequest(entry: RequestLogEntry) {
      await db.insert(schema.llmRequestLog).values(entry)
    },
  }
}

export type RequestLogService = ReturnType<typeof createRequestLogService>
