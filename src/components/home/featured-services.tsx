import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { featuredServices } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function FeaturedServices() {
  return (
    <section id="featured" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Featured Services
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Skills for Every Need
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore a variety of services offered by our talented community members.
              From music lessons to tech help, there's something for everyone.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 mt-12">
          {featuredServices.map((service) => {
            const placeholder = PlaceHolderImages.find((p) => p.id === service.imageId);
            const userAvatar = PlaceHolderImages.find((p) => p.id === service.user.avatarId);
            return (
              <Card key={service.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-[4/3] relative">
                    {placeholder && (
                      <Image
                        src={placeholder.imageUrl}
                        alt={placeholder.description}
                        fill
                        className="object-cover"
                        data-ai-hint={placeholder.imageHint}
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <Badge variant="secondary" className="mb-2">{service.category}</Badge>
                  <CardTitle className="text-xl font-headline mb-2">{service.title}</CardTitle>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        {userAvatar && (
                             <Avatar className="h-8 w-8">
                                <AvatarImage src={userAvatar.imageUrl} alt={service.user.name} data-ai-hint={userAvatar.imageHint} />
                                <AvatarFallback>{service.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )}
                        <span className="text-sm font-medium">{service.user.name}</span>
                    </div>
                     <p className="text-sm font-semibold">1 hr</p>
                </CardFooter>
              </Card>
            );
          })}
        </div>
         <div className="flex justify-center mt-12">
            <Button size="lg" variant="outline" asChild>
                <Link href="/explore">
                    Explore All Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
