import { useState, useLayoutEffect } from 'react';
import { flushSync } from 'react-dom';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// --- COMPONENTES GERAIS ---
import { Navbar } from './components/Navbar';
import { PrivateRoute } from './components/PrivateRoute';

// --- PÁGINAS DAS FERRAMENTAS (Sorteios/Bingo) ---
import { Home } from './pages/Home';
import { SorteioNomes } from './pages/ferramentas/SorteioNomes';
import { SorteioNumeros } from './pages/ferramentas/SorteioNumeros';
import { Bingo } from './pages/ferramentas/Bingo';

// --- PÁGINAS DA CONFERÊNCIA HG 2027 (ENCHEI-VOS) ---
import { HomeEvento } from './pages/eventos/HomeEvento';
import { EkklesiaStaff } from './pages/eventos/EkklesiaStaff';
import { EkklesiaCredential } from './pages/eventos/EkklesiaCredential';
import { EkklesiaDashboard } from './pages/eventos/EkklesiaDashboard';
import { PublicCatalog } from './pages/eventos/PublicCatalog';
import { MeetingManager } from './pages/eventos/MeetingManager';

const MainContent = () => {
  const location = useLocation();

  // Lógica de Tema
  const [isLightMode, setIsLightMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light';
  });

  useLayoutEffect(() => {
    const root = document.documentElement;
    // A página nova já nasce na cor final (o vidro fotografa o fundo certo); quem suaviza é o toggleTheme.
    root.classList.add('trocando-tema');
    document.body.classList.toggle('light-mode', isLightMode);
    // O vidro só percebe a troca por um atributo no <html> (ele não observa o <body>).
    root.dataset.theme = isLightMode ? 'light' : 'dark';
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');

    const timer = setTimeout(() => root.classList.remove('trocando-tema'), 80);
    return () => clearTimeout(timer);
  }, [isLightMode]);

  // O navegador fotografa a página antiga e a esmaece sobre a nova (duração no index.css).
  // Assim tudo muda junto e no mesmo ritmo: fundo, textos e vidro.
  const toggleTheme = () => {
    const change = () => flushSync(() => setIsLightMode(light => !light));
    if (document.startViewTransition) document.startViewTransition(change);
    else change();
  };

  // Lógica de Fundo Dinâmico
  const isEventRoute = location.pathname.startsWith('/encheivos');

  const getBackgroundClass = () => {
    if (isEventRoute) return isLightMode ? 'bg-cream-100 text-[#3B1218]' : 'bg-[#1F0B0E] text-white'; // Creme / Vinho Enchei-vos
    if (isLightMode) return 'bg-gray-100 text-gray-900';
    return 'bg-[#001233] text-white bg-[radial-gradient(ellipse_at_top,#001E3C,#000911)]'; // Azul Ferramentas
  };

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-500 ${getBackgroundClass()}`}>

      <Navbar isLightMode={isLightMode} toggleTheme={toggleTheme} />

      {/* CORREÇÃO AQUI: Removi 'flex flex-col items-center'. 
          Agora o main ocupa 100% da largura nativamente. */}
      <main className="grow w-full relative">
        <Routes>

          {/* === 1. FERRAMENTAS (Centralizadas com mx-auto) === */}
          {/* Adicionamos 'max-w-[1200px] mx-auto' AQUI, individualmente */}

          <Route path="/" element={
            <div className="w-full max-w-[1200px] mx-auto p-4 pt-10 flex flex-col items-center">
              <Home isLightMode={isLightMode} />
            </div>
          } />

          <Route path="/sorteio-nomes" element={
            <div className="w-full max-w-[1200px] mx-auto p-4 pt-10 flex flex-col items-center">
              <SorteioNomes />
            </div>
          } />

          <Route path="/sorteio-numeros" element={
            <div className="w-full max-w-[1200px] mx-auto p-4 pt-10 flex flex-col items-center">
              <SorteioNumeros />
            </div>
          } />

          <Route path="/bingo" element={
            <div className="w-full max-w-[1200px] mx-auto p-4 pt-10 flex flex-col items-center">
              <Bingo />
            </div>
          } />

          {/* === 2. CONFERÊNCIA HG 2027 — ENCHEI-VOS (Tela Cheia / Full Width) === */}
          {/* Aqui NÃO tem container restringindo largura */}

          <Route path="/encheivos" element={<HomeEvento isLightMode={isLightMode} />} />
          <Route path="/encheivos/credencial" element={<EkklesiaCredential isLightMode={isLightMode} />} />
          <Route path="/encheivos/loja" element={<PublicCatalog type="STORE" isLightMode={isLightMode} />} />
          <Route path="/encheivos/gourmet" element={<PublicCatalog type="CANTINA" isLightMode={isLightMode} />} />
          <Route path="/encheivos/reunioes" element={<MeetingManager isLightMode={isLightMode} />} />

          <Route path="/encheivos/dashboard" element={
            <PrivateRoute>
              <EkklesiaDashboard isLightMode={isLightMode} />
            </PrivateRoute>
          }
          />

          <Route path="/encheivos/admin" element={<EkklesiaStaff isLightMode={isLightMode} />} />

          {/* Links antigos (/ekklesia/...) continuam funcionando */}
          <Route path="/ekklesia/*" element={<EkklesiaRedirect />} />

        </Routes>
      </main>
    </div>
  );
};

// Redireciona /ekklesia/qualquer-coisa -> /encheivos/qualquer-coisa
function EkklesiaRedirect() {
  const location = useLocation();
  return <Navigate to={location.pathname.replace('/ekklesia', '/encheivos')} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <MainContent />
    </BrowserRouter>
  );
}

export default App;