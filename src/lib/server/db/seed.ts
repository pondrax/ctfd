import { db } from ".";
import { users } from "./data/users";
import { challenges, events } from "./data/challenges";

async function seed() {
  // Seed users
  console.log('Seeding users...');
  await db.query.users.upsert({
    data: await users as any
  })

  // Seed challenges
  console.log('Seeding events...');
  await db.execute('TRUNCATE TABLE events RESTART IDENTITY CASCADE')
  await db.query.events.upsert({
    data: events
  })

  // Seed challenges details
  console.log('Seeding challenges...');
  await db.execute('TRUNCATE TABLE challenges RESTART IDENTITY CASCADE')
  await db.query.challenges.upsert({
    data: challenges
  })
}

async function main() {
  try {
    await seed();
  } catch (error) {
    console.error(error);
    process.exit();
  }
  // const [, x, action] = process.argv;
  // console.log(action);

  // if (!action || !(action in actions)) {
  //   return console.error(`Usage: pnpm db:seed -- [${Object.keys(actions).join(' | ')}]`);
  //   // process.exit(1);
  //   // return;
  // }
  // await actions[action as keyof typeof actions]();
  process.exit();
}

main().catch(console.error);