import { form, query } from '$app/server';
import { db, type Queries } from '$lib/server/db';

export const get = query('unchecked', async <
  T extends keyof Queries,
  Params extends Parameters<Queries[T]['findMany']>[0]
>([table, params]: [T, Params]) => {
  const time = Date.now();
  const limit = Number(params?.limit ?? 10);
  const offset = Number(params?.offset ?? 0);
  //@ts-expect-error
  const data = await db.query[table].findManyAndCount({ ...params, limit, offset });

  const meta = {
    elapsed: Date.now() - time,
    limit,
    start: offset + 1,
    end: offset + limit < data.count ? offset + limit : data.count,
  };

  return {
    ...meta,
    ...data,
  };
});

export const save = form('unchecked', async () => {

})
export const create = form('unchecked', async <
  T extends keyof Queries,
  Params extends Parameters<Queries[T]['upsert']>[0]
>([table, params]: [T, Params]) => {
  const data = await db.query[table].upsert(params);
  return data;
});

export const schema = query(async () => {
  const schema = Object.keys(db.query);
  return schema;
})



const queries = ['users', 'challenges', 'events'] as const;

export const getUsers = query('unchecked', async (params: Parameters<Queries['users']['findMany']>[0]) => {
  const users = await db.query.users.findMany(params);
  return users;
})
export const getChallenges = query('unchecked', async (params: Parameters<Queries['challenges']['findMany']>[0]) => {
  const challenges = await db.query.challenges.findMany(params);
  return challenges;
})
export const getEvents = query('unchecked', async (params: Parameters<Queries['events']['findMany']>[0]) => {
  const events = await db.query.events.findMany(params);
  return events;
})
