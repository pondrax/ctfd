// import type { BuildQueryResult, ExtractTablesWithRelations } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/postgres-js';
import { env } from '$env/dynamic/private';
import { relations } from './relations';

import 'drizzle-plus/pg/findManyAndCount';
import 'drizzle-plus/pg/updateMany';
import 'drizzle-plus/pg/upsert';

if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

export const db = drizzle(env.DATABASE_URL, { relations });
// type Relations = typeof db._.schema

// export type Schema = ExtractTablesWithRelations<typeof db._.relations>;
// export type Schema = ExtractTablesWithRelations<typeof db._.fullSchema, typeof db._.schema>;
// export type Schema = typeof db._.relations
export type Queries = typeof db.query;

// type ExtractQueryConfig<T> = T extends { columns?: infer Col; with: infer With }
//   ? { columns: Col; with: With }
//   : {};

// export type QueryResult<
//   TableName extends keyof Queries,
//   Method extends 'findFirst' | 'findMany',
//   QueryConfig extends Parameters<Queries[TableName][Method]>[0]
// > =
//   BuildQueryResult<Schema, Schema[TableName], ExtractQueryConfig<QueryConfig>>;

// type Test = QueryResult<'users', 'findMany', {}>

export {
  relations
}
