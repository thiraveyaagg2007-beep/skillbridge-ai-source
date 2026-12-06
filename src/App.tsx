import { AppStoreProvider, useApp } from '@/lib/store';
import { useRoute } from '@/lib/router';
import { AppShell } from '@/components/AppShell';
import LandingPage from '@/pages/LandingPage';
import ProfilePage from '@/pages/ProfilePage';
import GoalsPage from '@/pages/GoalsPage';
import GapPage from '@/pages/GapPage';
import RecommendationsPage from '@/pages/RecommendationsPage';
import RoadmapPage from '@/pages/RoadmapPage';
import DashboardPage from '@/pages/DashboardPage';

function RoutedApp() {
  const route = useRoute();

  const page = (() => {
    switch (route) {
      case 'landing':
        return <LandingPage />;
      case 'profile':
        return <ProfilePage />;
      case 'goals':
        return <GoalsPage />;
      case 'gap':
        return <GapPage />;
      case 'recommendations':
        return <RecommendationsPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'dashboard':
        return <DashboardPage />;
      default:
        return <LandingPage />;
    }
  })();

  // Landing page has its own full-width marketing layout
  if (route === 'landing') return page;

  return <AppShell>{page}</AppShell>;
}

export default function App() {
  return (
    <AppStoreProvider>
      <RoutedApp />
    </AppStoreProvider>
  );
}
