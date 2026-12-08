import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';
export const collections = sqliteTable('shop_collections', {
  ownerHash:text('owner_hash').notNull(),
  kind:text('kind').notNull(),
  items:text('items').notNull(),
  revision:integer('revision').notNull().default(0),
  updatedAt:integer('updated_at').notNull(),
}, table=>[primaryKey({columns:[table.ownerHash,table.kind]})]);
export const projects = sqliteTable('shop_projects', {
  ownerHash:text('owner_hash').notNull(),
  id:text('id').notNull(),
  name:text('name').notNull(),
  items:text('items').notNull(),
  revision:integer('revision').notNull().default(0),
  updatedAt:integer('updated_at').notNull(),
}, table=>[primaryKey({columns:[table.ownerHash,table.id]})]);
export const marketingSettings=sqliteTable('shop_marketing_settings',{
  key:text('key').primaryKey(),data:text('data').notNull(),revision:integer('revision').notNull().default(0),writeToken:text('write_token').notNull(),
});
export const pricePeriods=sqliteTable('shop_price_periods',{
  id:text('id').primaryKey(),startsAt:integer('starts_at').notNull(),endsAt:integer('ends_at'),prices:text('prices').notNull(),
});
export const subscribers=sqliteTable('shop_newsletter_subscribers',{
  id:text('id').primaryKey(),email:text('email').notNull().unique(),status:text('status').notNull(),consent:text('consent').notNull(),
  requestedAt:integer('requested_at').notNull(),confirmedAt:integer('confirmed_at'),unsubscribedAt:integer('unsubscribed_at'),
  tokenHash:text('token_hash'),tokenExpires:integer('token_expires'),unsubscribeHash:text('unsubscribe_hash'),sentAt:integer('sent_at'),providerSynced:integer('provider_synced').notNull().default(0),
});
export const newsletterRate=sqliteTable('shop_newsletter_rate',{
  key:text('key').primaryKey(),count:integer('count').notNull(),expiresAt:integer('expires_at').notNull(),
});
export const newsletterConsentEvents=sqliteTable('shop_newsletter_consent_events',{
  id:text('id').primaryKey(),subscriberId:text('subscriber_id').notNull(),kind:text('kind').notNull(),consent:text('consent').notNull(),occurredAt:integer('occurred_at').notNull(),
});
