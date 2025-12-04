import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import { ViewState, User, UserRole, SiteContent } from './types';
import AdminDashboard from './components/AdminDashboard';
import BookingView from './components/BookingView';
import BlogSection from './components/BlogSection';
import { storage } from './services/storage';

// --- Sub-components for Home View (Now dynamic) ---

const Hero = ({ content, onAction }: { content: SiteContent['hero'], onAction: () => void }) => (
  <div className="relative bg-secondary text-white py-24 px-4 overflow-hidden">
    <div className="absolute inset-0 opacity-20">
        <img src={content.imageUrl} className="w-full h-full object-cover" alt="Background" />
    </div>
    <div className="relative max-w-7xl mx-auto text-center z-10">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight animate-fade-in-up">{content.title}</h1>
      <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto animate-fade-in-up delay-100">
        {content.subtitle}
      </p>
      <button 
        onClick={onAction}
        className="bg-accent text-secondary font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition transform hover:scale-105 shadow-lg animate-fade-in-up delay-200"
      >
        {content.buttonText}
      </button>
    </div>
  </div>
);

const InfoSection = ({ content }: { content: SiteContent['info'] }) => (
  <section className="py-16 bg-white px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-bold text-secondary mb-6">{content.title}</h2>
        <p className="text-gray-600 mb-4 text-lg leading-relaxed">
          {content.text1}
        </p>
        <p className="text-gray-600 mb-4 leading-relaxed">
          {content.text2}
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
          {content.bullets.map((bullet, idx) => (
             <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl overflow-hidden shadow-xl transform rotate-1 hover:rotate-0 transition duration-500 max-h-[400px]">
        <img src={content.imageUrl} alt="Consulting session" className="w-full h-full object-cover" />
      </div>
    </div>
  </section>
);

const AboutSection = ({ content }: { content: SiteContent['about'] }) => (
  <section className="py-16 bg-light px-4">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-secondary mb-12">{content.title}</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
          <img src={content.imageUrl} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div className="text-left max-w-lg">
          <h3 className="text-2xl font-bold text-primary mb-2">{content.name}</h3>
          <p className="text-gray-500 mb-4 font-medium uppercase tracking-wide">{content.role}</p>
          <p className="text-gray-600 mb-4">
            {content.description}
          </p>
          <p className="text-gray-600 italic">{content.quote}</p>
        </div>
      </div>
    </div>
  </section>
);

// --- Admin Login Component ---

const AdminLoginView = ({ onLoginSuccess }: { onLoginSuccess: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');
    
    try {
      await storage.login(email, password);
      // State update happens via onAuthStateChanged listener in main App component
      onLoginSuccess();
    } catch (err: any) {
      if (err.message.includes('auth/invalid-credential') || err.message.includes('auth/user-not-found') || err.message.includes('auth/wrong-password')) {
        setError('E-Mail oder Passwort falsch.');
      } else {
        setError('Login fehlgeschlagen: ' + err.message);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-secondary">Admin Bereich</h2>
            <p className="text-gray-500 text-sm mt-1">Bitte melden Sie sich an.</p>
        </div>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-Mail</label>
            <input 
              type="email" 
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="admin@beispiel.de"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Passwort</label>
            <input 
              type="password" 
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={isLoggingIn}
            className="w-full bg-primary text-white py-3 rounded-md font-bold hover:bg-teal-700 transition disabled:opacity-50"
          >
            {isLoggingIn ? 'Melde an...' : 'Anmelden'}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [user, setUser] = useState<User | null>(null);
  
  // Site Content State
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = storage.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Content Loader
  useEffect(() => {
    const loadContent = async () => {
      try {
        const content = await storage.getContent();
        setSiteContent(content);
      } catch (error) {
        console.error("Failed to load site content:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadContent();
  }, []);

  const handleLogout = () => {
    storage.logout();
    setCurrentView('HOME');
  };

  const updateSiteContent = (newContent: SiteContent) => {
    setSiteContent(newContent);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
         <p>Lade System...</p>
      </div>
    );
  }

  if (!siteContent) return <div className="p-10 text-center text-red-500">Fehler beim Laden der Inhalte.</div>;

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Navigation 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        currentUser={user}
        onLogout={handleLogout}
      />

      <main className="flex-grow">
        {currentView === 'HOME' && (
          <div className="animate-fade-in">
            <Hero content={siteContent.hero} onAction={() => setCurrentView('BOOKING')} />
            <InfoSection content={siteContent.info} />
            <AboutSection content={siteContent.about} />
            <div className="max-w-5xl mx-auto px-4 py-16">
               <BlogSection currentUser={user} />
            </div>
          </div>
        )}

        {currentView === 'BOOKING' && (
          <BookingView 
            currentUser={user} 
            onNavigateLogin={() => setCurrentView('LOGIN')} 
          />
        )}

        {currentView === 'ADMIN' && (
          user?.role === UserRole.ADMIN ? 
            <AdminDashboard initialContent={siteContent} onUpdateContent={updateSiteContent} /> 
            : 
            <div className="p-12 text-center text-red-500 font-bold text-xl">Zugriff verweigert - Bitte anmelden</div>
        )}

        {currentView === 'LOGIN' && (
          <AdminLoginView onLoginSuccess={() => setCurrentView('ADMIN')} />
        )}
      </main>

      <footer className="bg-secondary text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-lg mb-2">{siteContent.footer?.companyName || 'SystemFlow'}</h4>
            <p className="text-sm text-gray-400">{siteContent.footer?.address}</p>
          </div>
          <div className="text-center md:text-right text-sm text-gray-400">
             <p className="mb-2">Kontakt: {siteContent.footer?.email}</p>
            &copy; {new Date().getFullYear()} {siteContent.footer?.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;