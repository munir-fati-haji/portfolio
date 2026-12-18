import { DayMoment } from '../models/day-moment.model';

/**
 * The page reads as one day by the sea, from sunrise to sunset.
 * Each section is a moment of that day, keyed by its section id.
 */
export const DAY_MOMENTS: Record<string, DayMoment> = {
  hero: { time: '07:00', label: 'Sunrise' },
  about: { time: '08:30', label: 'About' },
  experience: { time: '10:00', label: 'Experience' },
  education: { time: '12:00', label: 'Education' },
  skills: { time: '13:30', label: 'Skills' },
  projects: { time: '15:00', label: 'Projects' },
  'working-on': { time: '16:30', label: 'Working on' },
  'case-study': { time: '18:00', label: 'Case study' },
  community: { time: '19:00', label: 'After hours' },
  contact: { time: '20:15', label: 'Golden hour' },
};
