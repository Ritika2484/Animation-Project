import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '@components/common/Button';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Total Stories', value: '24', icon: '📚' },
        { label: 'Active Users', value: '156', icon: '👥' },
        { label: 'Stories Read', value: '1,234', icon: '📖' },
        { label: 'Total Minutes', value: '5,678', icon: '⏱️' },
    ];

    return (
        <div className="admin-dashboard">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="admin-header">
                        <h1>Admin Dashboard</h1>
                        <Button onClick={() => navigate('/admin/upload')}>
                            Upload New Story
                        </Button>
                    </div>

                    <div className="admin-stats">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="admin-stat-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="admin-stat-icon">{stat.icon}</div>
                                <div className="admin-stat-content">
                                    <div className="admin-stat-value">{stat.value}</div>
                                    <div className="admin-stat-label">{stat.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="admin-actions">
                        <h2>Quick Actions</h2>
                        <div className="admin-actions-grid">
                            <Button onClick={() => navigate('/admin/upload')}>
                                📝 Upload Story
                            </Button>
                            <Button variant="outline">
                                📊 View Reports
                            </Button>
                            <Button variant="outline">
                                👥 Manage Users
                            </Button>
                            <Button variant="outline">
                                ⚙️ Settings
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminDashboard;
