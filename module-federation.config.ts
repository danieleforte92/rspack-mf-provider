import { createModuleFederationConfig } from '@module-federation/enhanced/rspack';

export default createModuleFederationConfig({
    name: 'header',
    manifest: true,
    exposes: {
        './Header': './src/Header.tsx',
    },
    shareStrategy: 'loaded-first',
    shared: {
        react: {
            singleton: true,
        },
        'react-dom': {
            singleton: true,
        },
    },
    dev: {
        disableHotTypesReload: true,
    }
});