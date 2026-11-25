import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { AppProvider } from './state/AppProvider';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
