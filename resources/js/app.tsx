import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Cache glob results to avoid re-evaluating on every resolve call
const mainPages = import.meta.glob('./Pages/**/*.{jsx,tsx}', { eager: true });
const modulePages = import.meta.glob('../../Modules/**/resources/js/Pages/**/*.{jsx,tsx}', { eager: true });

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => {
        // Normalize the component name (handle both forward and backslashes)
        const normalizedName = name.replace(/\\/g, '/');

        // Try main Pages directory first
        for (const [path, module] of Object.entries(mainPages)) {
            const normalizedPath = path
                .replace(/^\.\/Pages\//, '')
                .replace(/\.(jsx|tsx)$/, '')
                .replace(/\\/g, '/');
            if (normalizedPath === normalizedName) {
                return module;
            }
        }

        // Try module Pages directories
        for (const [path, module] of Object.entries(modulePages)) {
            // Extract the component path from the full module path
            // Path format from glob: '../../Modules/CertificateTemplate/resources/js/Pages/CertificateTemplate/Create.jsx'
            // We need to extract: 'CertificateTemplate/Create'
            const match = path.match(/resources\/js\/Pages\/(.+)\.(jsx|tsx)$/);
            if (match) {
                const componentPath = match[1].replace(/\\/g, '/');
                if (componentPath === normalizedName) {
                    return module;
                }
            }
        }

        // Debug: Log if component not found (remove in production)
        if (import.meta.env.DEV && normalizedName.includes('CertificateTemplate')) {
            console.log(`[Inertia Debug] Looking for: ${normalizedName}`);
            console.log(`[Inertia Debug] Module pages found:`, Object.keys(modulePages).filter(p => p.includes('CertificateTemplate')));
        }

        // Fallback: Use resolvePageComponent but only search module paths
        // This prevents it from looking in the wrong main Pages directory
        const moduleGlob = import.meta.glob('../../Modules/**/resources/js/Pages/**/*.{jsx,tsx}', { eager: false });
        return resolvePageComponent(name, moduleGlob);
    },
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
