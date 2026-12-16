export interface Service {
  /** Also used to pick the small diagram shown next to the service. */
  id: 'operating-model' | 'process-redesign' | 'systems-tools' | 'interim-leadership';
  name: string;
  /** One sentence, shown wherever the service is listed. */
  summary: string;
  description: string;
  /** What the client is left with. */
  deliverables: string[];
  duration: string;
}

export const services: Service[] = [
  {
    id: 'operating-model',
    name: 'Operating model design',
    summary:
      'Decides who owns what, how decisions get made and how teams hand work to each other.',
    description:
      'When a company grows fast, everyone keeps doing a bit of everything and nothing is quite anyone’s job. We work out the few accountabilities that matter, give each one an owner and make the handoffs between teams explicit.',
    deliverables: [
      'A one-page map of who owns what',
      'A decision guide: which decisions are made where, and by whom',
      'Agreed handoffs between teams, with a named person on each side',
      'A first draft of the team structure, if one is needed',
    ],
    duration: '4 to 6 weeks',
  },
  {
    id: 'process-redesign',
    name: 'Process redesign',
    summary:
      'Rebuilds the processes everyone complains about: orders, onboarding, invoicing, support.',
    description:
      'We follow real work as it happens, not the version in the handbook. Then we remove the steps nobody needs, settle the ones that keep getting argued about, and run the new process alongside the old one until your team trusts it.',
    deliverables: [
      'A map of the current process, with the delays and rework marked',
      'A simpler process, usually with half the steps',
      'Written steps that the people doing the work helped write',
      'A trial run of the new process, side by side with the old one',
    ],
    duration: '8 to 12 weeks',
  },
  {
    id: 'systems-tools',
    name: 'Systems and tools',
    summary:
      'Cuts the overlap between your tools so information is entered once and is easy to find.',
    description:
      'Most teams we meet use more tools than they can name. We list them, find where the same information is typed in twice and agree which tool is the source of truth for each kind of information. Then we connect the ones that should talk to each other and retire the rest.',
    deliverables: [
      'A list of every tool in use and what it costs',
      'One agreed source of truth for each kind of information',
      'A short plan for connecting tools and retiring the duplicates',
      'Working connections between the tools you keep',
    ],
    duration: '6 to 10 weeks',
  },
  {
    id: 'interim-leadership',
    name: 'Interim operations leadership',
    summary:
      'Puts an experienced operations lead inside your team while you hire, restructure or recover.',
    description:
      'Sometimes what you need is a person, not a plan. One of us joins your leadership team part-time for a fixed period, runs operations day to day and leaves behind a structure someone else can take over.',
    deliverables: [
      'A named consultant in your team for an agreed number of days a week',
      'Day-to-day running of operations, including your existing team',
      'A weekly summary for the leadership team',
      'A handover document so the next person can start cleanly',
    ],
    duration: '3 to 9 months',
  },
];
