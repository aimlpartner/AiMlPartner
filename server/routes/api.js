import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeHandler } from '../controllers/analyzeController.js';
import { emailReportHandler } from '../controllers/emailController.js';
import { buildRequestHandler } from '../controllers/buildController.js';
import { bookCallHandler } from '../controllers/bookCallController.js';
import { contactInquiryHandler } from '../controllers/contactController.js';
import { parseJobDescriptionHandler } from '../controllers/jobParserController.js';
import {
  getBlogConfigHandler,
  updateBlogConfigHandler,
  getBlogLogsHandler,
  generateBlogHandler,
  getCuratedImagesHandler,
  getGeneratedPostsHandler,
  saveBlogPostHandler,
  deleteBlogPostHandler,
  generateBlogImageHandler
} from '../controllers/blogController.js';
import { GEMINI_API_KEY } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Core API endpoints
router.post('/analyze', analyzeHandler);
router.post('/email-report', emailReportHandler);
router.post('/build-request', buildRequestHandler);
router.post('/book-call', bookCallHandler);
router.post('/contact', contactInquiryHandler);
router.post('/parse-job-description', parseJobDescriptionHandler);

// Automated Blog System endpoints
router.get('/blog/posts', getGeneratedPostsHandler);
router.post('/blog/posts', saveBlogPostHandler);
router.delete('/blog/posts/:id', deleteBlogPostHandler);
router.get('/blog/config', getBlogConfigHandler);
router.post('/blog/config', updateBlogConfigHandler);
router.get('/blog/logs', getBlogLogsHandler);
router.post('/blog/generate', generateBlogHandler);
router.post('/blog/generate-image', generateBlogImageHandler);
router.get('/blog/curated-images', getCuratedImagesHandler);

// Debug & Health status
router.get('/debug-status', (_req, res) => {
  const rootDir = path.join(__dirname, '..', '..');
  const envPath = path.join(rootDir, '.env');
  const distPath = path.join(rootDir, 'dist');
  const distIndexPath = path.join(distPath, 'index.html');

  let rootDirFiles = [];
  try {
    rootDirFiles = fs.readdirSync(rootDir);
  } catch (e) {
    rootDirFiles = [e.message];
  }

  let distFiles = [];
  try {
    if (fs.existsSync(distPath)) {
      distFiles = fs.readdirSync(distPath);
    }
  } catch (e) {
    distFiles = [e.message];
  }

  res.status(200).json({
    status: 'ok',
    hasApiKey: !!GEMINI_API_KEY,
    apiKeyLength: GEMINI_API_KEY ? GEMINI_API_KEY.length : 0,
    cwd: process.cwd(),
    rootDir,
    distPath,
    distExists: fs.existsSync(distPath),
    distIndexExists: fs.existsSync(distIndexPath),
    distFilesCount: distFiles.length,
    rootDirContents: rootDirFiles,
    envFilePath: envPath,
    envFileExists: fs.existsSync(envPath),
    nodeVersion: process.version,
    timestamp: new Date().toISOString()
  });
});

export default router;
