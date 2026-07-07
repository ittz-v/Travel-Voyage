import { BrowserRouter } from 'react-router-dom';
import { CompanionProvider } from './context/CompanionContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRouter from './routes/AppRouter';

/**
 * App – Root component wrapping everything with providers, layout, and routing.
 */
export default function App() {
  return (
    <BrowserRouter>
      <CompanionProvider>
        <div className="flex flex-col min-h-screen bg-background">
          <Navbar />
          <div className="flex-1">
            <AppRouter />
          </div>
          <Footer />
        </div>
      </CompanionProvider>
    </BrowserRouter>
  );
}
