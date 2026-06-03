ALTER TABLE "llm_request_log" ADD COLUMN "request_id" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "session_id" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "trace_id" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "source" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "operation_kind" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "provider" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "reason" text;--> statement-breakpoint
ALTER TABLE "llm_request_log" ADD COLUMN "stream" boolean;--> statement-breakpoint
CREATE INDEX "llm_request_log_user_id_created_at_idx" ON "llm_request_log" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "llm_request_log_created_at_idx" ON "llm_request_log" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "llm_request_log_request_id_idx" ON "llm_request_log" USING btree ("request_id");--> statement-breakpoint
CREATE INDEX "llm_request_log_trace_id_idx" ON "llm_request_log" USING btree ("trace_id");