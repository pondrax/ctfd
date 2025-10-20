import { db } from "$lib/server/db";

type Tables = typeof db.query;

export async function findFirst<
  T extends keyof Tables,
  Params extends Parameters<Tables[T]['findFirst']>[0]
>({ _table, ...params }: { _table: T } & Params) {
  //@ts-expect-error
  const data = await db.query[_table].findFirst(params);
  return data;
}

export async function findMany<
  T extends keyof Tables,
  Params extends Parameters<Tables[T]['findMany']>[0]
>({ _table, ...params }: { _table: T } & Params) {
  //@ts-expect-error
  const data = await db.query[_table].findMany(params);
  return data;
}

export async function findManyAndCount<
  T extends keyof Tables,
  Params extends Parameters<Tables[T]['findManyAndCount']>[0]
>({ _table, ...params }: { _table: T } & Params) {
  //@ts-expect-error
  const data = await db.query[_table].findManyAndCount(params);
  return data as unknown as { data: typeof data[]; count: number };
}

export async function saveMany<
  T extends keyof Tables,
  Params extends Parameters<Tables[T]['upsert']>[0]
>({ _table, ...params }: { _table: T } & Params) {
  const data = await db.query[_table].upsert(params);
  return data;
}

export async function updateMany<
  T extends keyof Tables,
  Params extends Parameters<Tables[T]['updateMany']>[0]
>({ _table, ...params }: { _table: T } & Params) {
  const data = await db.query[_table].updateMany(params);
  return data;
}
async function test() {

  const x1 = await findFirst({ _table: 'users', limit: 10, offset: 0, with: { event: true } })
  const x2 = await findMany({ _table: 'users', limit: 10, offset: 0, with: { event: true } })
  const x3 = await findManyAndCount({ _table: 'users', limit: 10, offset: 0, with: { event: true } })

  const y1 = await saveMany({
    _table: 'users', data: [{
      id: '123',
      name: 'test',
      email: 'test@example.com',
      password: '123456',
      eventId: '123',
    }]
  })
  const y2 = await updateMany({
    _table: 'users',
    set: {
      id: '123',
      name: 'test',
      email: 'test@example.com',
      password: '123456',
      eventId: '123',
    },
    where: {
      id: '123',
    }
  })
}



export { db }