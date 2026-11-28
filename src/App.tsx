import { BrowserRouter } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-sand">
        <Header />
        <main className="flex-1 ">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
