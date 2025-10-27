
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative container px-4 md:px-6 z-10">
        <div className="max-w-3xl mx-auto flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Your Time is Valuable. Trade it.
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Join KarmaPool, the community where you exchange skills and services for time, not money.
            Give an hour of your talent, get an hour of someone else's.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <Link href="/signup">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-black/20 text-white border-white/50 hover:bg-white/10">
              <PlayCircle className="mr-2 h-5 w-5" /> How It Works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
