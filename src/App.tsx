import React, { useState, useEffect, useRef } from 'react';
import { Topbar, BottomHeader, Route } from './components/Topbar';
import { DashboardPage } from './pages/DashboardPage';
import { PatientsPage } from './pages/PatientsPage';
import { AddPatientPage } from './pages/AddPatientPage';
import { FertilityAssessmentPage } from './pages/FertilityAssessmentPage';
import { InvestigationsPage } from './pages/InvestigationsPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { ReportsPage } from './pages/ReportsPage';
import {
  FollowupsPage, OpdPage, IpdPage, BillingsPage, RadiologyPage
} from './pages/DepartmentModulesPages';

export function App() {
  const [route, setRoute] = useState<Route>('dashboard');
  const [toast, setToast] = useState<string | null>(null);
  const [scrolledDown, setScrolledDown] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 80 && currentY > lastScrollY.current) {
        setScrolledDown(true);
      } else if (currentY < lastScrollY.current || currentY <= 40) {
        setScrolledDown(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { _t?: number })._t);
    (window as unknown as { _t?: number })._t = window.setTimeout(() => setToast(null), 2600);
  };

  const navigate = (nextRoute: Route) => {
    setRoute(nextRoute);
    setScrolledDown(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return <DashboardPage onNavigate={navigate} onToast={showToast} />;
      case 'patients':
        return <PatientsPage onNavigate={navigate} onToast={showToast} />;
      case 'add-patient':
        return <AddPatientPage onNavigate={navigate} onToast={showToast} />;
      case 'fertility-assessment':
        return <FertilityAssessmentPage onNavigate={navigate} onToast={showToast} />;
      case 'investigations':
      case 'laboratory':
        return <InvestigationsPage onNavigate={navigate} onToast={showToast} />;
      case 'treatments':
        return <TreatmentsPage onNavigate={navigate} onToast={showToast} />;
      case 'appointments':
        return <AppointmentsPage activeTab="appointments" onNavigate={navigate} onToast={showToast} />;
      case 'followups':
        return <FollowupsPage onNavigate={navigate} onToast={showToast} />;
      case 'opd':
        return <OpdPage onNavigate={navigate} onToast={showToast} />;
      case 'ipd':
        return <IpdPage onNavigate={navigate} onToast={showToast} />;
      case 'billings':
        return <BillingsPage onNavigate={navigate} onToast={showToast} />;
      case 'radiology':
        return <RadiologyPage onNavigate={navigate} onToast={showToast} />;
      case 'reports':
        return <ReportsPage onNavigate={navigate} onToast={showToast} />;
      default:
        return <DashboardPage onNavigate={navigate} onToast={showToast} />;
    }
  };

  return (
    <div id="app" style={{ paddingBottom: 60 }}>
      <Topbar currentRoute={route} onNavigate={navigate} hidden={scrolledDown} />
      <main className="main-content">{renderPage()}</main>
      <BottomHeader currentRoute={route} onNavigate={navigate} visible={scrolledDown} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
