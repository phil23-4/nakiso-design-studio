import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { queryClient } from '@/lib/query-client';
import { RootLayout } from '@/components/layout/RootLayout';
import { HomePage } from '@/pages/HomePage';
import { StoryPage } from '@/pages/StoryPage';
import { StudioPage } from './pages/StudioPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { ConsultationPage } from '@/pages/ConsultationPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'story', element: <StoryPage /> },
      { path: 'studio', element: <StudioPage /> },
      { path: 'portfolio', element: <PortfolioPage /> },
      { path: 'consult', element: <ConsultationPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}