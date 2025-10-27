import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Trophy, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function CommunitySpotlight() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Community Spotlight
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Thriving Together
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our communities are the heart of KarmaPool. See who's making a difference,
              discover popular services, and join a group near you.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-accent rounded-md p-3">
                <Trophy className="h-6 w-6 text-accent-foreground" />
              </div>
              <CardTitle>Top Earners</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Meet the members who have contributed the most hours this month. Their dedication inspires us all.
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-accent rounded-md p-3">
                <Sparkles className="h-6 w-6 text-accent-foreground" />
              </div>
              <CardTitle>New & Noteworthy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Check out the latest skills and services being offered by our creative community members.
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-accent rounded-md p-3">
                <Users className="h-6 w-6 text-accent-foreground" />
              </div>
              <CardTitle>Join a Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Find your tribe. Join communities based on your location, interests, or college.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-center mt-12">
            <Button size="lg" asChild>
              <Link href="/communities">Explore Communities</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
