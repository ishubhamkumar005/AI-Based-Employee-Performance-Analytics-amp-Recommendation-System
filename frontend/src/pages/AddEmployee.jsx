import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AddEmployee = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [department, setDepartment] = useState('');
    const [skills, setSkills] = useState('');
    const [performanceScore, setPerformanceScore] = useState('');
    const [experience, setExperience] = useState('');
    const [error, setError] = useState('');
    
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const employeeData = {
                name,
                email,
                department,
                skills: skills.split(',').map(s => s.trim()),
                performanceScore: Number(performanceScore),
                experience: Number(experience)
            };
            
            await axios.post('https://ai-based-employee-performance-analytics-muks.onrender.com/api/employees', employeeData, config);
            navigate('/');
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to add employee');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '600px' }}>
            <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <h2 className="text-center mb-4">Add New Employee</h2>
                {error && <div className="error-msg text-center">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" required className="form-input" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" required className="form-input" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Department</label>
                        <input type="text" required className="form-input" value={department} onChange={e => setDepartment(e.target.value)} />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Skills (comma separated)</label>
                        <input type="text" required className="form-input" placeholder="e.g. React, Node.js, MongoDB" value={skills} onChange={e => setSkills(e.target.value)} />
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">Performance Score (0-100)</label>
                            <input type="number" min="0" max="100" required className="form-input" value={performanceScore} onChange={e => setPerformanceScore(e.target.value)} />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">Years of Experience</label>
                            <input type="number" min="0" required className="form-input" value={experience} onChange={e => setExperience(e.target.value)} />
                        </div>
                    </div>
                    
                    <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%' }}>Save Employee</button>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;
