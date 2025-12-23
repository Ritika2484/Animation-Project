import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '@context/AuthContext';
import { userAPI } from '@api';
import Button from '@components/common/Button';
import Input from '@components/common/Input';
import './Profile.css';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [showPasswordChange, setShowPasswordChange] = useState(false);

    // Profile form state
    const [profileData, setProfileData] = useState({
        username: '',
        email: '',
        firstName: '',
        lastName: '',
        phoneNumber: '',
    });

    // Password change state
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    // Initialize profile data from user context
    useEffect(() => {
        if (user) {
            setProfileData({
                username: user.username || '',
                email: user.email || '',
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                phoneNumber: user.phoneNumber || '',
            });
        }
    }, [user]);

    // Handle profile input changes
    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle password input changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Save profile changes
    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await userAPI.updateProfile(profileData);

            if (response.success) {
                // Update user in context
                updateUser(response.data.user);
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
                setIsEditing(false);

                // Clear message after 3 seconds
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.message || 'Failed to update profile'
            });
        } finally {
            setLoading(false);
        }
    };

    // Change password
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        // Validate passwords match
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match' });
            setLoading(false);
            return;
        }

        // Validate password length
        if (passwordData.newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
            setLoading(false);
            return;
        }

        try {
            const response = await userAPI.changePassword({
                oldPassword: passwordData.oldPassword,
                newPassword: passwordData.newPassword,
            });

            if (response.success) {
                setMessage({ type: 'success', text: 'Password changed successfully!' });
                setShowPasswordChange(false);
                setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });

                // Clear message after 3 seconds
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.message || 'Failed to change password'
            });
        } finally {
            setLoading(false);
        }
    };

    // Cancel editing
    const handleCancel = () => {
        // Reset to original user data
        setProfileData({
            username: user.username || '',
            email: user.email || '',
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            phoneNumber: user.phoneNumber || '',
        });
        setIsEditing(false);
        setMessage({ type: '', text: '' });
    };

    return (
        <div className="profile-page">
            <div className="container">
                <motion.div
                    className="profile-container"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header */}
                    <div className="profile-header">
                        <div className="profile-avatar">
                            <span className="avatar-icon">
                                {user?.firstName?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase() || '👤'}
                            </span>
                        </div>
                        <div className="profile-header-info">
                            <h1>{user?.firstName && user?.lastName
                                ? `${user.firstName} ${user.lastName}`
                                : user?.username}</h1>
                            <p className="profile-email">{user?.email}</p>
                            <span className="profile-role-badge">{user?.role || 'user'}</span>
                        </div>
                    </div>

                    {/* Message Display */}
                    {message.text && (
                        <motion.div
                            className={`message ${message.type}`}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {message.type === 'success' ? '✅' : '❌'} {message.text}
                        </motion.div>
                    )}

                    {/* Profile Information */}
                    <div className="profile-section">
                        <div className="section-header">
                            <h2>Profile Information</h2>
                            {!isEditing && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setIsEditing(true)}
                                >
                                    ✏️ Edit Profile
                                </Button>
                            )}
                        </div>

                        <form onSubmit={handleSaveProfile} className="profile-form">
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Username</label>
                                    <Input
                                        type="text"
                                        name="username"
                                        value={profileData.username}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email</label>
                                    <Input
                                        type="email"
                                        name="email"
                                        value={profileData.email}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>First Name</label>
                                    <Input
                                        type="text"
                                        name="firstName"
                                        value={profileData.firstName}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your first name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Last Name</label>
                                    <Input
                                        type="text"
                                        name="lastName"
                                        value={profileData.lastName}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your last name"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Phone Number</label>
                                    <Input
                                        type="tel"
                                        name="phoneNumber"
                                        value={profileData.phoneNumber}
                                        onChange={handleProfileChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="form-actions">
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? 'Saving...' : '💾 Save Changes'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancel}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Password Change Section */}
                    <div className="profile-section">
                        <div className="section-header">
                            <h2>Security</h2>
                            {!showPasswordChange && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setShowPasswordChange(true)}
                                >
                                    🔒 Change Password
                                </Button>
                            )}
                        </div>

                        {showPasswordChange && (
                            <motion.form
                                onSubmit={handleChangePassword}
                                className="password-form"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <div className="form-grid">
                                    <div className="form-group full-width">
                                        <label>Current Password</label>
                                        <Input
                                            type="password"
                                            name="oldPassword"
                                            value={passwordData.oldPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            placeholder="Enter current password"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>New Password</label>
                                        <Input
                                            type="password"
                                            name="newPassword"
                                            value={passwordData.newPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            placeholder="Enter new password"
                                            minLength={6}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Confirm New Password</label>
                                        <Input
                                            type="password"
                                            name="confirmPassword"
                                            value={passwordData.confirmPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            placeholder="Confirm new password"
                                            minLength={6}
                                        />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? 'Changing...' : '🔒 Change Password'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            setShowPasswordChange(false);
                                            setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
                                            setMessage({ type: '', text: '' });
                                        }}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </motion.form>
                        )}
                    </div>

                    {/* Account Information */}
                    <div className="profile-section">
                        <h2>Account Information</h2>
                        <div className="info-grid">
                            <div className="info-item">
                                <span className="info-label">Account Created:</span>
                                <span className="info-value">
                                    {user?.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })
                                        : 'N/A'}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Account Type:</span>
                                <span className="info-value">{user?.role === 'admin' ? 'Administrator' : 'User'}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
