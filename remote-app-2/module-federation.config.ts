export const mfConfig = {
  name: "remote_app_2",
  exposes: {
    "./Module": "./src/index.ts",
  },
  shared: ["react", "react-dom"],
};
