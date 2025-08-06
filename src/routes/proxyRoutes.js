import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const router = express.Router();


// const proxyMiddleware = createProxyMiddleware({
//   target: 'https://jsonplaceholder.typicode.com',
//   changeOrigin: true,
// });

router.use(
  '/service1',
  createProxyMiddleware({
    target: 'https://jsonplaceholder.typicode.com',
    changeOrigin: true,
    pathRewrite: {
      '^/service1': '', // removes `/service1` before forwarding
    },
  })
);


// router.get('/test', (req, res) => {
//   res.json({ message: 'Test endpoint reached' });
// });


export default router;
