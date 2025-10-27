
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CtaSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Ready to Join the Karma Economy?
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Sign up today and start exchanging your skills and time with a vibrant community.
            Your next learning adventure is just a click away.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
          <Button size="lg" className="w-full" asChild>
            <Link href="/signup">Get Started for Free</Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            Give an hour, get an hour. It's that simple.
          </p>
        </div>
      </div>
    </section>
  );
}
