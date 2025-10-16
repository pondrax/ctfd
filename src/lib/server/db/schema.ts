import { createId } from '../../utils';
import { pgTable, text, integer, timestamp, boolean } from 'drizzle-orm/pg-core';

const id = () => text('id').primaryKey().$default(() => createId());
const created = timestamp('created', { mode: 'string', withTimezone: true })
	.defaultNow()
const updated = timestamp('updated', { mode: 'string', withTimezone: true })
	.defaultNow()
	.$onUpdate(() => new Date().toISOString())

export const users = pgTable('users', {
	id: id(),
	email: text('email').unique(),
	password: text('password'),
	token: text('token'),
	created,
	updated
});

export const challenges = pgTable('challenges', {
	id: id(),
	name: text('name'),
	created,
	updated
})
export const challengesDetails = pgTable('challengesDetails', {
	id: id(),
	challengeId: text('challenge_id').references(() => challenges.id),
	name: text('name'),
	description: text('description'),
	hint: text('hint'),
	flag: text('flag'),
	points: integer('points').default(0),
	status: text('status').$type<'open' | 'close'>().default('close'),
	created,
	updated
})

export const submissions = pgTable('submissions', {
	id: id(),
	userId: text('user_id').references(() => users.id),
	challengeId: text('challenge_id').references(() => challenges.id),
	flag: text('flag'),
	isCorrect: boolean('is_correct').default(false),
	created,
	updated
})