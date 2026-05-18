import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async (searchQuery = '') => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const url = searchQuery 
                ? `https://ai-based-employee-performance-analytics-muks.onrender.com/api/employees/search?department=${searchQuery}`
                : `https://ai-based-employee-performance-analytics-muks.onrender.com/api/employees`;
            const { data } = await axios.get(url, config);
            setEmployees(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching employees:', error);
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchEmployees(search);
    };

    return (
        <div className="container">
            <div className="dashboard-header">
                <h2>Employee Directory</h2>
                <Link to="/add-employee" className="btn btn-primary">+ Add Employee</Link>
            </div>

            <form onSubmit={handleSearch} className="search-bar">
                <input 
                    type="text" 
                    className="form-input search-input" 
                    placeholder="Search by Department..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="btn btn-outline">Search</button>
            </form>

            {loading ? (
                <div className="loading">Loading employees...</div>
            ) : employees.length === 0 ? (
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <p>No employees found.</p>
                </div>
            ) : (
                <div className="employee-grid">
                    {employees.map(emp => (
                        <div key={emp._id} className="glass-panel employee-card">
                            <h3>{emp.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{emp.email}</p>
                            
                            <div style={{ marginBottom: '1rem' }}>
                                <span className="badge">{emp.department}</span>
                                <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success-color)' }}>
                                    Score: {emp.performanceScore}
                                </span>
                            </div>
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                {emp.skills.slice(0, 3).map((skill, index) => (
                                    <span key={index} className="badge" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-secondary)' }}>
                                        {skill}
                                    </span>
                                ))}
                                {emp.skills.length > 3 && <span className="badge">+{emp.skills.length - 3}</span>}
                            </div>
                            
                            <Link to={`/ai-recommendation/${emp._id}`} state={{ employee: emp }} className="btn btn-outline" style={{ width: '100%', display: 'block' }}>
                                Generate AI Report
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
