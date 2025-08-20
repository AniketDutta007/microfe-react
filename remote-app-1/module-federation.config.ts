export const mfConfig = {
  name: "remote_app_1",
  exposes: {
    "./Module": "./src/index.ts",
  },
  shared: ["react", "react-dom"],
};
