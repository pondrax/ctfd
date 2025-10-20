import { defineRelations } from "drizzle-orm";
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  users: {
    event: r.one.events({
      from: r.users.id,
      to: r.events.id,
    })
  }
  // users: {
  // },
  // challenges: {
  // },
  // challengesDetails: {
  // },
  // submissions: {
  // },
}))
