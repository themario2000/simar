CREATE TABLE `shop_collections` (
	`owner_hash` text NOT NULL,
	`kind` text NOT NULL,
	`items` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	PRIMARY KEY(`owner_hash`, `kind`)
);
