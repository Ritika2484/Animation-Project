import { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AVATAR_OPTIONS } from '@utils/constants';
import { ChildContext } from '@context/ChildContext';
import { childAPI } from '@api';
import Input from '@components/common/Input';
import Button from '@components/common/Button';
import Toast from '@components/common/Toast';
import './CreateChild.css';

const CreateChild = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const editId = searchParams.get('edit');
    const isEditMode = !!editId;

    const { addChild } = useContext(ChildContext);
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        avatar: AVATAR_OPTIONS[0],
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [fetchingChild, setFetchingChild] = useState(isEditMode);
    const [toast, setToast] = useState({ show: false, message: '', type: '' });

    // Fetch child data if in edit mode
    useEffect(() => {
        const fetchChildData = async () => {
            if (editId) {
                try {
                    const response = await childAPI.getChildById(editId);
                    const child = response.data?.child;

                    if (child) {
                        setFormData({
                            name: child.name || '',
                            age: child.age?.toString() || '',
                            avatar: child.avatar || AVATAR_OPTIONS[0],
                        });
                    }
                } catch (error) {
                    setToast({
                        show: true,
                        message: 'Failed to load child profile',
                        type: 'error'
                    });
                } finally {
                    setFetchingChild(false);
                }
            }
        };

        fetchChildData();
    }, [editId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleAvatarSelect = (avatar) => {
        setFormData(prev => ({ ...prev, avatar }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.age) newErrors.age = 'Age is required';
        else if (formData.age < 0 || formData.age > 18) newErrors.age = 'Age must be between 0 and 18';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);

        try {
            const childData = {
                name: formData.name,
                age: parseInt(formData.age),
                avatar: formData.avatar,
            };

            let response;
            if (isEditMode) {
                // Update existing child
                response = await childAPI.updateChild(editId, childData);
                setToast({
                    show: true,
                    message: `${formData.name}'s profile updated successfully! 🎉`,
                    type: 'success'
                });
            } else {
                // Create new child
                response = await childAPI.createChild(childData);

                // Add child to context
                if (addChild && response.data?.child) {
                    addChild(response.data.child);
                }

                setToast({
                    show: true,
                    message: `${formData.name}'s profile created successfully! 🎉`,
                    type: 'success'
                });
            }

            // Navigate back after 1.5 seconds
            setTimeout(() => {
                if (isEditMode) {
                    navigate(`/child/${editId}`);
                } else {
                    navigate('/');
                }
            }, 1500);
        } catch (error) {
            setToast({
                show: true,
                message: error.message || `Failed to ${isEditMode ? 'update' : 'create'} child profile`,
                type: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    if (fetchingChild) {
        return (
            <div className="create-child-page">
                <div className="container container-md">
                    <div className="loading-state">Loading child profile...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="create-child-page">
            {toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ show: false, message: '', type: '' })}
                    duration={3000}
                />
            )}

            <div className="container container-md">
                <motion.div
                    className="create-child-container"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Back Button */}
                    <button
                        className="back-button"
                        onClick={() => navigate(isEditMode ? `/child/${editId}` : '/')}
                        type="button"
                    >
                        ← Back
                    </button>

                    <div className="create-child-header">
                        <h1>{isEditMode ? 'Edit Child Profile' : 'Create Child Profile'}</h1>
                        <p>{isEditMode ? 'Update your little reader\'s profile' : 'Set up a profile for your little reader'}</p>
                    </div>

                    <form className="create-child-form" onSubmit={handleSubmit}>
                        <Input
                            label="Child's Name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            error={errors.name}
                            placeholder="Enter name"
                            required
                            disabled={loading}
                        />

                        <Input
                            label="Age"
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            error={errors.age}
                            placeholder="Enter age"
                            required
                            min="0"
                            max="18"
                            disabled={loading}
                        />

                        <div className="avatar-selection">
                            <label className="avatar-label">Choose Avatar</label>
                            <div className="avatar-grid">
                                {AVATAR_OPTIONS.map((avatar) => (
                                    <button
                                        key={avatar}
                                        type="button"
                                        className={`avatar-option ${formData.avatar === avatar ? 'selected' : ''}`}
                                        onClick={() => handleAvatarSelect(avatar)}
                                        disabled={loading}
                                    >
                                        {avatar}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="create-child-actions">
                            <Button type="submit" size="lg" fullWidth disabled={loading}>
                                {loading
                                    ? (isEditMode ? 'Updating...' : 'Creating...')
                                    : (isEditMode ? '💾 Update Profile' : '✨ Create Profile')
                                }
                            </Button>
                            {!isEditMode && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="lg"
                                    fullWidth
                                    onClick={() => navigate('/')}
                                    disabled={loading}
                                >
                                    Skip for Now
                                </Button>
                            )}
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default CreateChild;
