import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);

  // Create users
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice',
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      name: 'Bob',
    },
  });

  console.log(`Created users: ${alice.name}, ${bob.name}`);

  // Create saved colors for Alice
  await prisma.savedColor.upsert({
    where: { userId_hexValue: { userId: alice.id, hexValue: '#FF0000' } },
    update: {},
    create: {
      name: 'Red',
      hexValue: '#FF0000',
      rgbValue: 'rgb(255,0,0)',
      hslValue: 'hsl(0,100%,50%)',
      userId: alice.id,
    },
  });

  await prisma.savedColor.upsert({
    where: { userId_hexValue: { userId: alice.id, hexValue: '#0000FF' } },
    update: {},
    create: {
      name: 'Blue',
      hexValue: '#0000FF',
      rgbValue: 'rgb(0,0,255)',
      hslValue: 'hsl(240,100%,50%)',
      userId: alice.id,
    },
  });

  // Create saved colors for Bob
  await prisma.savedColor.upsert({
    where: { userId_hexValue: { userId: bob.id, hexValue: '#00FF00' } },
    update: {},
    create: {
      name: 'Green',
      hexValue: '#00FF00',
      rgbValue: 'rgb(0,255,0)',
      hslValue: 'hsl(120,100%,50%)',
      userId: bob.id,
    },
  });

  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
