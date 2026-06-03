import { bigint, boolean, index, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

import { nanoid } from '../utils/id'

export const llmRequestLog = pgTable('llm_request_log', {
  id: text('id').primaryKey().$defaultFn(() => nanoid()),
  userId: text('user_id').notNull(), // NOTICE: do NOT use foreign key constraint here to avoid potential performance issues on high-concurrency writes
  requestId: text('request_id'),
  sessionId: text('session_id'),
  traceId: text('trace_id'),
  source: text('source'),
  operationKind: text('operation_kind'),
  provider: text('provider'),
  reason: text('reason'),
  stream: boolean('stream'),
  model: text('model').notNull(),
  status: integer('status').notNull(),
  durationMs: integer('duration_ms').notNull(),
  fluxConsumed: bigint('flux_consumed', { mode: 'number' }).notNull(),
  promptTokens: integer('prompt_tokens'),
  completionTokens: integer('completion_tokens'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, table => [
  index('llm_request_log_user_id_created_at_idx').on(table.userId, table.createdAt),
  index('llm_request_log_created_at_idx').on(table.createdAt),
  index('llm_request_log_request_id_idx').on(table.requestId),
  index('llm_request_log_trace_id_idx').on(table.traceId),
])
