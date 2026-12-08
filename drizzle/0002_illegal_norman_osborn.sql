CREATE TABLE `shop_marketing_settings` (
	`key` text PRIMARY KEY NOT NULL,
	`data` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`write_token` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `shop_newsletter_rate` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `shop_price_periods` (
	`id` text PRIMARY KEY NOT NULL,
	`starts_at` integer NOT NULL,
	`ends_at` integer,
	`prices` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `shop_newsletter_subscribers` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`status` text NOT NULL,
	`consent` text NOT NULL,
	`requested_at` integer NOT NULL,
	`confirmed_at` integer,
	`unsubscribed_at` integer,
	`token_hash` text,
	`token_expires` integer,
	`unsubscribe_hash` text,
	`sent_at` integer,
	`provider_synced` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `shop_newsletter_subscribers_email_unique` ON `shop_newsletter_subscribers` (`email`);