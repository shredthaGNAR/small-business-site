export interface Person {
  name: string;
  role: string;
  bio: string;
}

export const people: Person[] = [
  {
    name: 'Priya Raman',
    role: 'Founder and lead consultant',
    bio: 'Priya spent nine years running operations at a 400-person logistics company before moving into consulting. They started Millrace in 2017 after watching too many capable teams struggle with their own processes.',
  },
  {
    name: 'Tom Okafor',
    role: 'Partner',
    bio: 'Tom came from a background in systems and data. They work out where information gets stuck between tools, and what to do about it.',
  },
  {
    name: 'Sara Lindqvist',
    role: 'Consultant',
    bio: 'Sara joined from a design studio where they were head of delivery. They run our process redesign work and most of our workshops.',
  },
];
