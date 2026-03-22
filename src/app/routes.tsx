import { createBrowserRouter } from 'react-router-dom';
import { SiteShell } from '@/components/layout/SiteShell';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { EventsPage } from '@/pages/EventsPage';
import { HomePage } from '@/pages/HomePage';
import { ProgramsPage } from '@/pages/ProgramsPage';
import { TeamPage } from '@/pages/TeamPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'programs', element: <ProgramsPage /> },
      { path: 'events', element: <EventsPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
]);
