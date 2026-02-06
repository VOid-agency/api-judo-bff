CREATE INDEX "authentication_user_id_idx" ON "authentication" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "authentication_expires_at_idx" ON "authentication" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "authentication_access_token_idx" ON "authentication" USING btree ("access_token");