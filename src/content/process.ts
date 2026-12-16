export interface Step {
  name: string;
  duration: string;
  description: string;
}

export const process: Step[] = [
  {
    name: 'Diagnose',
    duration: '2 to 3 weeks',
    description:
      'We sit with the people doing the work and follow real cases from start to finish. You get a short list of where time and money are actually being lost.',
  },
  {
    name: 'Plan',
    duration: '2 weeks',
    description:
      'Together we choose the few changes that will matter most. Each one gets an owner from your team and a date.',
  },
  {
    name: 'Deliver',
    duration: '8 to 12 weeks',
    description:
      'We work alongside your team to make the changes, trying each one on real work before it replaces the old way.',
  },
  {
    name: 'Hand over',
    duration: '90 days of follow-up',
    description:
      'Your team runs the new process. We stay on the end of the phone, check in monthly and help when something drifts.',
  },
];
