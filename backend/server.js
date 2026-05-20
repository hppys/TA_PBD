import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// GET /api/stats
app.get('/api/stats', async (req, res) => {
    const start = Date.now();
    try {
        const [totalEmployees]   = await pool.query('SELECT COUNT(*) as total FROM employees');
        const [totalDepartments] = await pool.query('SELECT COUNT(*) as total FROM departments');
        const [totalManagers]    = await pool.query('SELECT COUNT(*) as total FROM manager_profiles');
        res.json({
            totalEmployees:   totalEmployees[0].total,
            totalDepartments: totalDepartments[0].total,
            totalManagers:    totalManagers[0].total,
            queryTime:        Date.now() - start
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/employees?page=1
app.get('/api/employees', async (req, res) => {
    const start  = Date.now();
    const page   = parseInt(req.query.page) || 1;
    const limit  = 50;
    const offset = (page - 1) * limit;
    try {
        const [rows] = await pool.query(
            'SELECT emp_no, first_name, last_name, gender, hire_date FROM employees LIMIT ? OFFSET ?',
            [limit, offset]
        );
        const [totalRows] = await pool.query('SELECT COUNT(*) as count FROM employees');
        res.json({
            data:       rows,
            page:       page,
            totalPages: Math.ceil(totalRows[0].count / limit),
            queryTime:  Date.now() - start
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/managers
app.get('/api/managers', async (req, res) => {
    const start = Date.now();
    try {
        const [rows] = await pool.query('SELECT * FROM manager_profiles');
        res.json({
            data:      rows,
            queryTime: Date.now() - start
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/search?q=Facello
app.get('/api/search', async (req, res) => {
    const start    = Date.now();
    const lastName = req.query.q || '';
    if (!lastName.trim()) {
        return res.json({ data: [], queryTime: 0 });
    }
    try {
        const [rows] = await pool.query(
            'SELECT emp_no, first_name, last_name, gender, hire_date FROM employees WHERE last_name = ?',
            [lastName]
        );
        res.json({
            data:      rows,
            queryTime: Date.now() - start
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/dept-stats
app.get('/api/dept-stats', async (req, res) => {
    const start = Date.now();
    try {
        const [rows] = await pool.query(`
            SELECT d.dept_name, COUNT(de.emp_no) as total
            FROM departments d
            JOIN dept_emp de ON d.dept_no = de.dept_no
            WHERE de.to_date = '9999-01-01'
            GROUP BY d.dept_name
            ORDER BY total DESC
        `);
        res.json({ data: rows, queryTime: Date.now() - start });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
