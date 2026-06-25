import { pgTable, uuid, varchar, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';

export const urgencyEnum = pgEnum('urgency', ['normal', 'urgent', 'emergency']);
export const contactMethodEnum = pgEnum('contact_method', ['phone', 'email', 'text']);

export const leads = pgTable('leads', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  service: varchar('service', { length: 100 }),
  message: text('message'),
  urgency: urgencyEnum('urgency').default('normal'),
  preferredContact: contactMethodEnum('preferred_contact').default('phone'),
  source: varchar('source', { length: 100 }),
  landingPage: varchar('landing_page', { length: 255 }),
  utmSource: varchar('utm_source', { length: 100 }),
  utmMedium: varchar('utm_medium', { length: 100 }),
  utmCampaign: varchar('utm_campaign', { length: 100 }),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
