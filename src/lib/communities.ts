export type Community = {
  id: string;
  name: string;
  description: string;
  imageId: string;
  memberCount: number;
};

export const allCommunities: Community[] = [
  {
    id: '1',
    name: 'Karma Coders',
    description: 'A community for developers to share skills, collaborate on projects, and help each other with coding challenges.',
    imageId: 'community-techies',
    memberCount: 128,
  },
  {
    id: '2',
    name: 'Artisan Alley',
    description: 'Connect with painters, sculptors, and crafters. Share your work, learn new techniques, and find inspiration.',
    imageId: 'community-artists',
    memberCount: 84,
  },
  {
    id: '3',
    name: 'Green Thumbs',
    description: 'For garden lovers! Exchange tips on growing your own food, composting, and creating beautiful green spaces.',
    imageId: 'community-gardeners',
    memberCount: 231,
  },
  {
    id: '4',
    name: 'The Writer\'s Block',
    description: 'A space for writers of all genres to share their work, get feedback, and overcome writer\'s block together.',
    imageId: 'community-writers',
    memberCount: 62,
  },
  {
    id: '5',
    name: 'Music Makers',
    description: 'Musicians unite! Jam together, share your music, and find collaborators for your next masterpiece.',
    imageId: 'community-musicians',
    memberCount: 98,
  },
  {
    id: '6',
    name: 'Foodie Friends',
    description: 'Share recipes, organize potlucks, and explore the culinary world with fellow food enthusiasts.',
    imageId: 'community-foodies',
    memberCount: 155,
  },
];
