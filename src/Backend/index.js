import express from 'express';
import cors from 'cors';
import pool from "../Backend/src/config/db.js"

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running', timestamp: new Date().toISOString() });
});

// Example Route to Test Database Connection
app.get('/api/test-db', async(req , res) => {
  try{
    const result = await pool.query("SELECT NOW()");
    console.log(result)
    res.status(200).json({
      status: 'ok',
      message: 'Database connection successful',
      time: result.rows[0].now
    })
  } catch(error){
    console.error('Database connection error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
      error: error.message
    })
  }
})


// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});