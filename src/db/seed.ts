import { db } from "../lib/db";

async function main() {
  const owner = await db.user.upsert({
    where: { clerkId: "seed_owner_1" },
    update: {
      firstName: "Seed",
      lastName: "Owner",
      email: "seed.owner@example.com",
    },
    create: {
      clerkId: "seed_owner_1",
      firstName: "Seed",
      lastName: "Owner",
      email: "seed.owner@example.com",
    },
  });

  const existingRestaurant = await db.restaurant.findFirst({
    where: {
      ownerId: owner.id,
      name: "Seed Diner",
    },
  });

  const restaurant = existingRestaurant
    ? await db.restaurant.update({
        where: { id: existingRestaurant.id },
        data: { name: "Seed Diner", ownerId: owner.id },
      })
    : await db.restaurant.create({
        data: {
          name: "Seed Diner",
          ownerId: owner.id,
        },
      });

  const existingTier = await db.tier.findFirst({
    where: {
      restaurantId: restaurant.id,
      name: "Bronze",
    },
  });

  await (existingTier
    ? db.tier.update({
        where: { id: existingTier.id },
        data: {
          restaurantId: restaurant.id,
          name: "Bronze",
          visitThreshold: 3,
        },
      })
    : db.tier.create({
        data: {
          restaurantId: restaurant.id,
          name: "Bronze",
          visitThreshold: 3,
        },
      }));

  console.log(`Seeded: owner=${owner.id} restaurant=${restaurant.id}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    process.exit(0);
  });
