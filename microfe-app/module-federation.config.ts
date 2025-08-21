export const mfConfig = {
    name: "microfe_app",
    filename: "remoteEntry.js",
    exposes: {
        "./Header": "./src/components/Header.tsx",
        "./Footer": "./src/components/Footer.tsx",
    },
    remotes: {
        remoteApp1: "remote_app_1@http://localhost:4201/remoteEntry.js",
        remoteApp2: "remote_app_2@http://localhost:4202/remoteEntry.js",
    },
    shared: {
        react: { singleton: true, strictVersion: true, requiredVersion: "^19.0.0" },
        "react-dom": { singleton: true, strictVersion: true, requiredVersion: "^19.0.0" },
        "@auth0/auth0-react": {
            singleton: true,
            strictVersion: true,
            requiredVersion: "2.4.0",
        }
    },
};
export default mfConfig;
