CREATE TABLE "figma_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"file_key" text NOT NULL,
	"event_type" text NOT NULL,
	"triggered_by" text,
	"page_name" text,
	"payload" jsonb,
	"created_at" timestamp with time zone DEFAULT now(),
	"digested_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "file_channel_map" (
	"file_key" text PRIMARY KEY NOT NULL,
	"project_name" text NOT NULL,
	"active" boolean DEFAULT true
);
