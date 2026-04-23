import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

function getUserNameParts(fullName: string | null | undefined) {
  if (!fullName) {
    return { firstName: "", lastName: "" };
  }

  const [firstName = "", ...rest] = fullName.trim().split(/\s+/);
  return {
    firstName,
    lastName: rest.join(" "),
  };
}

export async function ensureClerkUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) {
    throw new Error("Authenticated Clerk user is missing an email address.");
  }

  const derivedName = getUserNameParts(clerkUser.fullName);
  const firstName = clerkUser.firstName ?? derivedName.firstName;
  const lastName = clerkUser.lastName ?? derivedName.lastName;

  const existingUser = await db.user.findUnique({
    where: { clerkId: clerkUser.id },
  });

  if (!existingUser) {
    return db.user.create({
      data: {
        clerkId: clerkUser.id,
        email,
        firstName,
        lastName,
      },
    });
  }

  if (
    existingUser.email !== email ||
    existingUser.firstName !== firstName ||
    existingUser.lastName !== lastName
  ) {
    return db.user.update({
      where: { id: existingUser.id },
      data: {
        email,
        firstName,
        lastName,
      },
    });
  }

  return existingUser;
}
