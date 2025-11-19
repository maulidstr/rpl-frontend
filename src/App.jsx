import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import AppRoutes from './routes';

function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return <AppRoutes />;
}

export default App;