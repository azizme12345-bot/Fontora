import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT) || 3000;

  // Serve static files from public directory first (including generated sitemap.xml, robots.txt, ads.txt)
  app.use(express.static(path.join(__dirname, 'public')));

  // Google Search Console file verification handler
  app.get('/google:id(*).html', (req, res) => {
    const filename = `google${req.params.id}.html`;
    const filePath = path.join(__dirname, 'public', filename);
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.send(`google-site-verification: ${filename}`);
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Fontora server running on port ${PORT}`);
  });
}

startServer();
