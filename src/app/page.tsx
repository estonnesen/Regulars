import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { cn } from "@/lib/utils";

export default async function Home() {
  const { userId } = await auth();

  return (
    <main className="flex flex-1 items-center px-6 py-16">
      <section className="mx-auto grid w-full max-w-6xl gap-10 rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-[0_30px_80px_rgba(32,24,16,0.08)] md:grid-cols-[1.2fr_0.8fr] md:p-12">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-500">
            Restaurant loyalty, without punch cards
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-stone-950">
            Turn check-ins into regulars.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-stone-600">
            Guests scan a code, restaurants track repeat visits, and loyalty
            status updates in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            {userId ? (
              <Link href="/" className={cn(buttonVariants(), "px-4")}>
                You&apos;re signed in
              </Link>
            ) : (
              <>
                <Link href="/sign-up" className={cn(buttonVariants(), "px-4")}>
                  Create account
                </Link>
                <Link
                  href="/sign-in"
                  className={cn(buttonVariants({ variant: "outline" }), "px-4")}
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-stone-950 p-6 text-stone-50">
          <div className="mb-8 text-sm uppercase tracking-[0.24em] text-stone-400">
            Setup status
          </div>
          <div className="space-y-4 text-sm text-stone-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Clerk middleware is active and auth pages are mounted.
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Signed-in users are provisioned into the app database on request.
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Remaining manual work: set live Clerk keys and configure the Clerk
              dashboard URLs.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
