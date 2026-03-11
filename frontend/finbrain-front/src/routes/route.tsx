import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginView from '../pages/site/login/IndexLogin';
import DashboardView from '../pages/app/dashbord/IndexDash';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import DevBrainView from '../pages/app/devbrain/Index';
import FinancesView from '../pages/app/finances/Index';
import { themeMantine } from '../theme/theme';

export default function AppRoutes() {
  return (
    // TODO: Criar o alert, auth e permission provider para proteger as rotas
    <BrowserRouter>
      <MantineProvider theme={themeMantine}>
        <Notifications position="top-right" />
        <Routes>
          <Route path="/login" element={<LoginView />} />
          <Route path="/dashboard" element={<DashboardView />} />
          <Route path="/devbrain" element={<DevBrainView />} />
          <Route path="/finances" element={<FinancesView />} />
        </Routes>
      </MantineProvider>
    </BrowserRouter>
  );
}
