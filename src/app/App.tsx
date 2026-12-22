import { StoreProvider } from '@/store/StoreContext';
import { AppRoutes } from './routes';

export default function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  );
}
