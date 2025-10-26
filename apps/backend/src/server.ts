import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'TeamFlow API is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.get('/api', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to TeamFlow API',
    version: '1.0.0',
  });
});

// Sample data endpoint
app.get('/api/projects', (req: Request, res: Response) => {
  res.json([
    {
      id: '1',
      name: 'Project Alpha',
      description: 'Sample project for demonstration',
      status: 'active',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Project Beta',
      description: 'Another sample project',
      status: 'active',
      createdAt: new Date().toISOString(),
    },
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 TeamFlow Backend running on http://localhost:${PORT}`);
});

export default app;

