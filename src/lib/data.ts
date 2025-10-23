export type Service = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageId: string;
  user: {
    name: string;
    avatarId: string;
  };
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  handle: string;
  imageId: string;
};

export const featuredServices: Service[] = [
  {
    id: '1',
    title: 'Guitar Lessons for Beginners',
    description: 'Learn the basics of acoustic guitar, from chords to your first song. No experience needed!',
    category: 'Music',
    imageId: 'guitar-lesson',
    user: {
      name: 'Aisha Khan',
      avatarId: 'user-avatar-1',
    },
  },
  {
    id: '2',
    title: 'Introduction to Vinyasa Yoga',
    description: 'A gentle introduction to Vinyasa flow yoga. Perfect for improving flexibility and reducing stress.',
    category: 'Wellness',
    imageId: 'yoga-class',
    user: {
      name: 'Rohan Mehta',
      avatarId: 'user-avatar-2',
    },
  },
  {
    id: '3',
    title: 'Spanish Conversation Practice',
    description: 'Practice your Spanish speaking skills with a native speaker. All levels are welcome!',
    category: 'Languages',
    imageId: 'language-exchange',
    user: {
      name: 'Sofia Garcia',
      avatarId: 'user-avatar-3',
    },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'KarmaPool helped me learn how to bake sourdough! It\'s amazing to connect with talented people in my neighborhood without spending a dime.',
    name: 'Priya Sharma',
    handle: 'Baking Enthusiast',
    imageId: 'testimonial-1',
  },
  {
    id: '2',
    quote: 'I offered my graphic design skills and in return, I got help setting up my home garden. This is what community is all about. 10/10 experience.',
    name: 'Vikram Singh',
    handle: 'Freelance Designer',
    imageId: 'testimonial-2',
  },
  {
    id: '3',
    quote: 'As a student, KarmaPool is a lifesaver. I get tutoring for tough subjects by helping others with their presentation skills. It\'s a win-win!',
    name: 'Anjali Reddy',
    handle: 'University Student',
    imageId: 'testimonial-3',
  },
];
