export const mfConfig = {
    name: "remote_app_1",
    filename: "remoteEntry.js",
    exposes: {
        "./Module": "./src/index.ts",
        "./Screen1": "./src/components/Screen1.tsx",
        "./routes": "./src/routes.tsx",
    },
    remotes: {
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
