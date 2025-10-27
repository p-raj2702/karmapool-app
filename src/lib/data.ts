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

export const allServices: Service[] = [
  ...featuredServices,
  {
    id: '4',
    title: 'Home-cooked Meal Prep',
    description: 'Too busy to cook? I can help prepare healthy and delicious meals for your week.',
    category: 'Food',
    imageId: 'cooking-class',
    user: {
      name: 'David Chen',
      avatarId: 'user-avatar-4',
    },
  },
  {
    id: '5',
    title: 'Basic Bike Maintenance',
    description: 'Learn to fix a flat tire, adjust your brakes, and keep your bike in top shape.',
    category: 'DIY',
    imageId: 'bike-maintenance',
    user: {
      name: 'Maria Rodriguez',
      avatarId: 'user-avatar-2',
    },
  },
  {
    id: '6',
    title: 'Resume & Cover Letter Review',
    description: 'Get feedback on your job application materials to land your dream job.',
    category: 'Professional',
    imageId: 'resume-review',
    user: {
      name: 'John Doe',
      avatarId: 'user-avatar-1',
    },
  },
  {
    id: '7',
    title: 'Pet Sitting (Cats & Dogs)',
    description: 'Going out of town? I\'ll take care of your furry friends while you\'re away.',
    category: 'Pets',
    imageId: 'pet-sitting',
    user: {
      name: 'Emily White',
      avatarId: 'user-avatar-3',
    },
  },
  {
    id: '8',
    title: 'Digital Marketing Consultation',
    description: 'Need help with your social media or online presence? Let\'s chat about your strategy.',
    category: 'Business',
    imageId: 'digital-marketing',
    user: {
      name: 'Chris Lee',
      avatarId: 'user-avatar-4',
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
