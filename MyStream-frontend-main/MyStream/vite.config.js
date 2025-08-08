// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })



import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // <-- Add this

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: path.resolve(__dirname, 'src'), // <-- Add this line
    },
  },
});

// import path from 'path';
// import checker from 'vite-plugin-checker';
// import { loadEnv, defineConfig } from 'vite';
// import react from '@vitejs/plugin-react-swc';

// // ----------------------------------------------------------------------

// const PORT = 3032;

// const env = loadEnv('all', process.cwd());

// export default defineConfig({
//   // base: env.VITE_BASE_PATH,
//   plugins: [
//     react(),
//     checker({
//       eslint: {
//         lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
//       },
//       overlay: {
//         position: 'tl',
//         initialIsOpen: false,
//       },
//     }),
//   ],
//   resolve: {
//     alias: [
//       {
//         find: /^~(.+)/,
//         replacement: path.join(process.cwd(), 'node_modules/$1'),
//       },
//       {
//         find: /^src(.+)/,
//         replacement: path.join(process.cwd(), 'src/$1'),
//       },
//     ],
//   },
//   server: { port: PORT, host: true },
//   preview: { port: PORT, host: true },
// });
