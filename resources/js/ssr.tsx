import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import ReactDOMServer from 'react-dom/server';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Cache glob results to avoid re-evaluating on every resolve call
const mainPages = import.meta.glob('./Pages/**/*.{jsx,tsx}', { eager: true });
const modulePages = import.meta.glob('../../Modules/**/resources/js/Pages/**/*.{jsx,tsx}', { eager: true });

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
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
                // e.g., '../../Modules/CertificateTemplate/resources/js/Pages/CertificateTemplate/Create.tsx'
                // should match 'CertificateTemplate/Create'
                const match = path.match(/resources\/js\/Pages\/(.+)\.(jsx|tsx)$/);
                if (match) {
                    const componentPath = match[1].replace(/\\/g, '/');
                    if (componentPath === normalizedName) {
                        return module;
                    }
                }
            }
            
            // Fallback to resolvePageComponent for other cases (lazy loading)
            return resolvePageComponent(
                name,
                import.meta.glob([
                    './Pages/**/*.{jsx,tsx}',
                    '../../Modules/**/resources/js/Pages/**/*.{jsx,tsx}',
                ], { eager: false })
            );
        },
        setup: ({ App, props }) => {
            return <App {...props} />;
        },
    }),
);
