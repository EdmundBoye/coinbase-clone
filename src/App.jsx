import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import AssetDetail from './pages/AssetDetail';
import Learn from './pages/Learn';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

// Pages that should NOT show the standard footer/navbar
const FULL_PAGE_ROUTES = ['/signin', '/signup'];

// Layout wrapper that conditionally renders navbar and footer
const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

// Auth layout (no footer)
const AuthLayout = ({ children }) => {
  return <main>{children}</main>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes - no standard layout */}
        <Route path="/signin" element={<AuthLayout><SignIn /></AuthLayout>} />
        <Route path="/signup" element={<AuthLayout><SignUp /></AuthLayout>} />

        {/* Main app routes - with navbar + footer */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/explore" element={<Layout><Explore /></Layout>} />
        <Route path="/asset/:id" element={<Layout><AssetDetail /></Layout>} />
        <Route path="/learn" element={<Layout><Learn /></Layout>} />

        {/* 404 fallback */}
        <Route path="*" element={
          <Layout>
            <div className="min-h-screen bg-cb-dark flex items-center justify-center pt-16">
              <div className="text-center px-4">
                <div className="text-8xl font-bold text-cb-blue mb-4">404</div>
                <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
                <p className="text-cb-gray-light mb-8">The page you're looking for doesn't exist.</p>
                <a href="/" className="btn-primary">Go home</a>
              </div>
            </div>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
