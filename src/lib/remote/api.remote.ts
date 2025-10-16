import { query } from '$app/server';
import { db, type Queries } from '$lib/server/db';

export const getMany = query('unchecked', async <
  T extends keyof Queries,
  Params extends Parameters<Queries[T]['findMany']>[0]
>([table, params]: [T, Params]) => {
  const data = await db.query[table].findManyAndCount(params);

  const limit = Number(params?.limit ?? 10);
  const offset = Number(params?.offset ?? 0);

  const meta = {
    total: data.count,
    limit,
    prev: offset > 0 ? Math.max(offset - limit, 0) : null,
    next: offset + limit < data.count ? offset + limit : null
  };

  return {
    ...data,
    meta
  };
});



export const getSchema = query(async () => {
  const schema = Object.keys(db.query);
  return schema;
})
