export const mfConfig = {
  name: "microfe_app",
  exposes: {
    "./Module": "./src/index.ts",
  },
  shared: ["react", "react-dom"],
};
export default mfConfig;
