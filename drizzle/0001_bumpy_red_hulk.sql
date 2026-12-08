CREATE TABLE `shop_projects` (
	`owner_hash` text NOT NULL,
	`id` text NOT NULL,
	`name` text NOT NULL,
	`items` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	PRIMARY KEY(`owner_hash`, `id`)
);
