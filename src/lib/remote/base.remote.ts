import { form, query } from "$app/server";
import { db } from "$lib/server/db";
import { type } from "arktype";
import typia from 'typia';
import * as hooks from "$lib/server/db/hooks";

type SaveManyArgs = Parameters<typeof hooks.saveMany>[0];
type FindManyArgs = Parameters<typeof db.query.users.findMany>[0];


const saveType = typia.createValidate<{
  _table: SaveManyArgs['_table'],
  data: SaveManyArgs['data'],
}>();

const testType = typia.createValidate<{
  _table: 'string',
  email: 'string'
}>()

const coba = type({
  table: '"users"',
  email: 'string',
})
export const saveUser = form(testType, async (params) => {
  console.log('aa', params)
  // params
  // await hooks.saveMany(params)
})

const schema = typia.createValidate<FindManyArgs>();

export const getUser = query(schema, async (params: FindManyArgs) => {
  return await db.query.users.findManyAndCount(params)
})


// type FindManyArgs = InferFindManyArgs<typeof db.query.users>

// const queryParamsSchema = type(db.query.users.findMany.arguments);

// schema.users.$inferSelect
// const findMany = query(queryParamsSchema, async (params) => {
//   return await db.query.users.findMany(params)
// })
// findMany({})
// Export individual handlers
// export const getUsers = createQueryHandler('users');
// export const getChallenges = createQueryHandler('challenges');
// export const getEvents = createQueryHandler('events');