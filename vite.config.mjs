import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const aliasPublicPlugin = () => ({
  name: 'alias-public-runtime',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && req.url.startsWith('/@public/')) {
        req.url = req.url.replace('/@public/', '/');
      }
      next();
    });
  },
});

export default defineConfig({
  plugins: [aliasPublicPlugin(), react()],
})


