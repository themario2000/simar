CREATE TABLE `shop_newsletter_consent_events` (
	`id` text PRIMARY KEY NOT NULL,
	`subscriber_id` text NOT NULL,
	`kind` text NOT NULL,
	`consent` text NOT NULL,
	`occurred_at` integer NOT NULL
);
