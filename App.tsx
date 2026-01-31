
import React, { useState, Suspense, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';
import { Onboarding } from './components/Onboarding';
import { AuthModal } from './components/AuthModal';
import { Landing } from './components/Landing';
import { Skill } from './types';
import { SKILLS, SCENARIOS } from './constants';
import { Language } from './translations';
import { auth } from './lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';

const App: React.FC = () => {
  // --- Global State ---
  const [hasEntered, setHasEntered] = useState(false); // New state for Landing
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedScenario, setSelectedScenario] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [lang, setLang] = useState<Language>('en');

  // --- Auth & Pro Status ---
  const [user, setUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  
  const [isPro, setIsPro] = useState(() => {
      if (typeof window !== 'undefined') {
          return localStorage.getItem('myStack_isPro') === 'true';
      }
      return false;
  });
  
  const [customStackNames, setCustomStackNames] = useState<string[]>([]);

  // Listen to Firebase Auth Changes
  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        if (currentUser) {
            setAuthModalOpen(false);
            setHasEntered(true); // Auto enter if logged in
        }
    });
    return () => unsubscribe();
  }, []);

  // Check for first-time user (only if entered)
  useEffect(() => {
    if (hasEntered) {
        try {
            const hasSeen = localStorage.getItem('hasSeenOnboarding');
            if (!hasSeen) {
                const timer = setTimeout(() => {
                    setShowOnboarding(true);
                }, 1500); // Slight delay after scene load
                return () => clearTimeout(timer);
            }
        } catch (e) {
            setShowOnboarding(true);
        }
    }
  }, [hasEntered]);

  const handleCloseOnboarding = () => {
      setShowOnboarding(false);
      try {
          localStorage.setItem('hasSeenOnboarding', 'true');
      } catch (e) {}
  };

  const handleOpenOnboarding = () => {
      setShowOnboarding(true);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSelectSkill = (skill: Skill) => {
    setActiveSkill(skill);
  };

  const handleClose = () => {
    setActiveSkill(null);
  };

  const handleScenarioChange = (scenario: string) => {
      setSelectedScenario(scenario);
      if (scenario) {
          setSelectedCategory('All');
          setSearchQuery('');
          setCustomStackNames([]); 
      }
  };

  const handleCategoryChange = (category: string) => {
      setSelectedCategory(category);
      if (category !== 'All') {
          setSelectedScenario('');
          setCustomStackNames([]); 
      }
  };

  const handleUnlockPro = () => {
      setIsPro(true);
      try {
          localStorage.setItem('myStack_isPro', 'true');
      } catch (e) {}
  };

  const handleSaveCustomStack = (skillNames: string[]) => {
      setCustomStackNames(skillNames);
      setSelectedScenario('');
      setSelectedCategory('All');
      setSearchQuery('');
  };

  const handleLogout = async () => {
    if (auth) await signOut(auth);
    setUser(null);
    setHasEntered(false); // Optional: Go back to landing on logout?
  };

  // Mock Login Handler
  const handleMockLogin = () => {
      const mockUser = {
          uid: 'demo-user-123',
          email: 'demo@mystack.io',
          displayName: 'Demo User',
          emailVerified: true,
          isAnonymous: false,
          metadata: {},
          providerData: [],
          refreshToken: '',
          tenantId: null,
          delete: async () => {},
          getIdToken: async () => 'mock-token',
          getIdTokenResult: async () => ({} as any),
          reload: async () => {},
          toJSON: () => ({}),
          phoneNumber: null,
          photoURL: null
      } as unknown as User;
      
      setUser(mockUser);
      setAuthModalOpen(false);
      setHasEntered(true); // Enter app
  };

  // Landing Enter Handler
  const handleEnterSystem = () => {
      // Open Auth Modal immediately to force login/demo
      setAuthModalOpen(true);
  };

  const categories = useMemo(() => {
    const cats = new Set(SKILLS.map(s => s.category));
    return ['All', ...Array.from(cats).sort()];
  }, []);

  const filteredSkills = useMemo(() => {
    let result = SKILLS;

    if (customStackNames.length > 0) {
        return SKILLS; 
    }

    if (selectedScenario && SCENARIOS[selectedScenario]) {
        const stackNames = SCENARIOS[selectedScenario];
        result = result.filter(skill => stackNames.includes(skill.name));
    }
    else if (selectedCategory !== 'All') {
        result = result.filter(skill => skill.category === selectedCategory);
    }

    const query = searchQuery.toLowerCase().trim();
    if (query) {
        result = result.filter(skill => 
            skill.name.toLowerCase().includes(query) || 
            skill.abbr.toLowerCase().includes(query) ||
            skill.category.toLowerCase().includes(query)
        );
    }
    
    return result;
  }, [searchQuery, selectedCategory, selectedScenario, customStackNames]);

  return (
    <div className={`w-full h-screen relative transition-colors duration-500 ${theme === 'dark' ? 'bg-neutral-950' : 'bg-gray-50'}`}>
      
      {/* 1. Landing / Gatekeeper */}
      {!hasEntered && <Landing onEnter={handleEnterSystem} />}

      {/* 2. Main App (Rendered only after entry) */}
      {hasEntered && (
        <>
            <Overlay 
                activeProject={activeSkill} 
                onClose={handleClose} 
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
                theme={theme}
                toggleTheme={toggleTheme}
                scenarios={Object.keys(SCENARIOS)}
                selectedScenario={selectedScenario}
                onScenarioChange={handleScenarioChange}
                onOpenHelp={handleOpenOnboarding}
                lang={lang}
                setLang={setLang}
                isPro={isPro}
                onUnlockPro={handleUnlockPro}
                onSaveCustomStack={handleSaveCustomStack}
                user={user}
                onLoginClick={() => setAuthModalOpen(true)}
                onLogoutClick={handleLogout}
            />

            <Onboarding 
                isOpen={showOnboarding} 
                onClose={handleCloseOnboarding}
                lang={lang}
            />
            
            <Canvas
                camera={{ position: [0, 0, 8], fov: 45 }}
                dpr={[1, 2]}
                gl={{ antialias: true, toneMapping: 3 }}
            >
                <Suspense fallback={null}>
                    <Scene 
                        onSelectSkill={handleSelectSkill} 
                        activeSkill={activeSkill}
                        skills={filteredSkills}
                        isSearching={searchQuery.length > 0 || selectedScenario.length > 0}
                        theme={theme}
                        customStackNames={customStackNames}
                    />
                </Suspense>
            </Canvas>
        </>
      )}

      {/* 3. Auth Modal (Always accessible) */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        theme={theme}
        onMockLogin={handleMockLogin}
      />
    </div>
  );
};

export default App;
