import './ParentDashboard.css';

const ParentDashboard = ({ children }) => {
    const totalChildren = children?.length || 0;
    const totalStories = children?.reduce((acc, child) => acc + (child.storiesRead || 0), 0) || 0;
    const totalMinutes = children?.reduce((acc, child) => acc + (child.readingMinutes || 0), 0) || 0;

    return (
        <div className="parent-dashboard">
            <h2 className="parent-dashboard-title">Reading Progress</h2>

            <div className="parent-dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon">👨‍👩‍👧‍👦</div>
                    <div className="stat-content">
                        <div className="stat-value">{totalChildren}</div>
                        <div className="stat-label">Children</div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <div className="stat-content">
                        <div className="stat-value">{totalStories}</div>
                        <div className="stat-label">Stories Read</div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">⏱️</div>
                    <div className="stat-content">
                        <div className="stat-value">{totalMinutes}</div>
                        <div className="stat-label">Minutes</div>
                    </div>
                </div>
            </div>

            {children && children.length > 0 && (
                <div className="parent-dashboard-children">
                    <h3>Individual Progress</h3>
                    {children.map((child) => (
                        <div key={child._id} className="child-progress">
                            <div className="child-progress-header">
                                <span className="child-progress-avatar">{child.avatar || '👤'}</span>
                                <span className="child-progress-name">{child.name}</span>
                            </div>
                            <div className="child-progress-stats">
                                <span>📖 {child.storiesRead || 0} stories</span>
                                <span>⏱️ {child.readingMinutes || 0} min</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ParentDashboard;
