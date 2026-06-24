import { BrowserRouter } from 'react-router-dom';
import { WizardProvider } from '@/context/WizardContext';
import { AppRouter }      from '@/router/AppRouter';
import '@/styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <WizardProvider>
        <AppRouter />
      </WizardProvider>
    </BrowserRouter>
  );
}
