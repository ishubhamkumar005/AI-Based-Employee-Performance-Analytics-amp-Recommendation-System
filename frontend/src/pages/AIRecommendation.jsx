import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AIRecommendation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    
    const [employee, setEmployee] = useState(location.state?.employee || null);
    const [aiData, setAiData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!employee) {
            navigate('/');
            return;
        }
        
        fetchAIRecommendation();
    }, [employee, navigate]);

    const fetchAIRecommendation = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.post('https://ai-based-employee-performance-analytics-muks.onrender.com/api/ai/recommend', { employee }, config);
            setAiData(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch AI recommendations. Please check server logs.');
            setLoading(false);
        }
    };

    if (loading) return <div className="container loading">Generating AI Analytics for {employee?.name}...</div>;
    if (error) return <div className="container error-msg text-center">{error}</div>;

    return (
        <div className="container">
            <Link to="/" className="btn btn-outline mb-4">← Back to Dashboard</Link>
            
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                    <div>
                        <h2>{employee.name}</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>{employee.department} • {employee.experience} years experience</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: employee.performanceScore >= 80 ? 'var(--success-color)' : 'var(--secondary-color)' }}>
                            {employee.performanceScore}/100
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Performance Score</div>
                    </div>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ marginBottom: '0.5rem' }}>Skills Matrix</h4>
                    <div>
                        {employee.skills.map((skill, i) => (
                            <span key={i} className="badge" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>{skill}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid var(--primary-color)' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    ✨ AI Insights
                </h3>
                
                <div style={{ marginTop: '1.5rem' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ color: 'var(--secondary-color)' }}>Promotion Recommendation</h4>
                        <p style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                            {aiData?.promotionRecommendation || 'Data unavailable'}
                        </p>
                    </div>
                    
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ color: 'var(--secondary-color)' }}>Training Suggestions</h4>
                        <ul style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem 1rem 1rem 2.5rem', borderRadius: '8px' }}>
                            {aiData?.trainingSuggestions?.length > 0 
                                ? aiData.trainingSuggestions.map((train, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{train}</li>)
                                : <li>No specific training recommended.</li>
                            }
                        </ul>
                    </div>
                    
                    <div>
                        <h4 style={{ color: 'var(--secondary-color)' }}>Overall AI Feedback</h4>
                        <p style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', fontStyle: 'italic' }}>
                            "{aiData?.feedback || 'Feedback generation failed.'}"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIRecommendation;
