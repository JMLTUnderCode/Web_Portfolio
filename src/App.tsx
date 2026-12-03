import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/animation/ScrollToTop';
import Header from './components/Header';
import Navbar from './components/Navbar';

const About = lazy(() => import('./pages/About'));
const Resume = lazy(() => import('./pages/Resume').then((module) => ({ default: module.Resume })));
const GitHubMetrics = lazy(() =>
    import('./pages/GitHub_Metrics').then((module) => ({ default: module.GitHub_Metrics }))
);
const Projects = lazy(() =>
    import('./pages/Projects').then((module) => ({ default: module.Projects }))
);

/** Define las rutas de la aplicación y mantiene el header y la navegación fuera de las vistas perezosas. */
function App() {
    return (
        <HashRouter>
            <ScrollToTop />
            <main>
                <Header />
                <div className="main-content">
                    <Navbar />
                    <Suspense fallback={<div className="pages active" aria-busy="true" />}>
                        <Routes>
                            <Route path="/" element={<Navigate to="/about" replace />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/resume" element={<Resume />} />
                            <Route path="/github_metrics" element={<GitHubMetrics />} />
                            <Route path="/projects" element={<Projects />} />
                        </Routes>
                    </Suspense>
                </div>
            </main>
        </HashRouter>
    );
}

export default App;
