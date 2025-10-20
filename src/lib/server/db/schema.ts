import { createId } from '../../utils';
import { pgTable, text, integer, timestamp, boolean } from 'drizzle-orm/pg-core';

const id = text('id').primaryKey().$default(() => createId());
const created = timestamp('created', { mode: 'string', withTimezone: true })
	.defaultNow()
const updated = timestamp('updated', { mode: 'string', withTimezone: true })
	.defaultNow()
	.$onUpdate(() => new Date().toISOString())

export const users = pgTable('users', {
	id,
	email: text('email').unique(),
	name: text('name'),
	password: text('password'),
	token: text('token'),
	created,
	updated
});

export const events = pgTable('events', {
	id,
	name: text('name'),
	created,
	updated
})

export const challenges = pgTable('challenges', {
	id,
	eventId: text('event_id').references(() => events.id),
	name: text('name'),
	category: text('category'),
	description: text('description'),
	hint: text('hint'),
	flag: text('flag'),
	files: text('files').array(),
	points: integer('points').default(0),
	status: text('status').$type<'open' | 'close'>().default('close'),
	created,
	updated
})

export const submissions = pgTable('submissions', {
	id,
	userId: text('user_id').references(() => users.id),
	challengeId: text('challenge_id').references(() => challenges.id),
	flag: text('flag'),
	isCorrect: boolean('is_correct').default(false),
	created,
	updated
})