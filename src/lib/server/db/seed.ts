import { db } from ".";
import { users } from "./data/users";
import { challenges, challengesDetails } from "./data/challenges";

async function seed() {
  // Seed users
  console.log('Seeding users...');
  await db.query.users.upsert({
    data: await users as any
  })

  // Seed challenges
  console.log('Seeding challenges...');
  await db.query.challenges.upsert({
    data: challenges
  })

  // Seed challenges details
  console.log('Seeding challenges details...');
  await db.query.challengesDetails.upsert({
    data: [
      {
        id: 'trial-1',
        name: 'Trial 1',
        description: '<p>A trial challenge to get you started.</p>',
        challengeId: 'trial',
        flag: 'CSIRT{trial}',
        points: 100,
        hint: 'Copy teks ini ke flag: CSIRT{trial}',
      }, {
        id: 'trial-2',
        name: 'Trial 2',
        description: '<p>A trial challenge to get you started.</p>',
        challengeId: 'trial',
        flag: 'CSIRT{trial-2}',
        points: 100,
        hint: 'Copy teks ini ke flag: CSIRT{trial-2}',
      }, {
        id: 'trial-3',
        name: 'Trial 3',
        description: '<p>A trial challenge to get you started.</p>',
        challengeId: 'trial',
        flag: 'CSIRT{trial-3}',
        points: 100,
        hint: 'Copy teks ini ke flag: CSIRT{trial-3}',
      }
    ]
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