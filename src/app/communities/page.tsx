'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { allCommunities } from '@/lib/communities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Check } from 'lucide-react';

export default function CommunitiesPage() {
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(new Set());

  const handleJoin = (communityId: string) => {
    setJoinedCommunities((prev) => new Set(prev).add(communityId));
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          Find Your Tribe
        </h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Join communities based on your location, interests, or college. 
          Share your skills and connect with like-minded people.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 lg:gap-8">
        {allCommunities.map((community) => {
          const placeholder = PlaceHolderImages.find((p) => p.id === community.imageId);
          const isJoined = joinedCommunities.has(community.id);
          return (
            <Card key={community.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="aspect-[3/2] relative">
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
              <CardContent className="p-6 flex-grow flex flex-col">
                <CardTitle className="text-xl font-headline mb-2">{community.name}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-3 flex-grow">
                  {community.description}
                </p>
                <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{isJoined ? community.memberCount + 1 : community.memberCount} members</span>
                    </div>
                    <Button 
                      variant={isJoined ? "secondary" : "outline"} 
                      onClick={() => handleJoin(community.id)}
                      disabled={isJoined}
                    >
                      {isJoined ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Joined
                        </>
                      ) : (
                        'Join'
                      )}
                    </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
