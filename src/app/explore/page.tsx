'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { allServices, Service } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SearchBar } from '@/components/search-bar';

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = allServices.filter((service) =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          Explore All Services
        </h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Discover the diverse skills and talents our community has to offer. Find what you need, or get inspired to offer your own service.
        </p>
        <div className="w-full max-w-lg">
          <SearchBar
            placeholder="Search for services, skills, or members..."
            onSearch={setSearchTerm}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8">
        {filteredServices.map((service) => {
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
       {filteredServices.length === 0 && (
          <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No services found matching your search.</p>
          </div>
        )}
    </div>
  );
}
