import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AGE_GROUPS, READING_LEVELS, GENRES } from '@utils/constants';
import Input from '@components/common/Input';
import Button from '@components/common/Button';
import { createStory } from '@api/story.api';
import { uploadImage, uploadAudio } from '@api/upload.api';
import './UploadStory.css';

const UploadStory = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [storyData, setStoryData] = useState({
        title: '',
        description: '',
        author: '',
        ageGroup: '',
        readingLevel: '',
        genre: '',
        coverImage: null,
    });
    const [pages, setPages] = useState([{ text: '', image: null, audio: null }]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStoryData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setStoryData(prev => ({ ...prev, [name]: files[0] }));
        }
    };

    const handlePageChange = (index, field, value) => {
        const newPages = [...pages];
        newPages[index][field] = value;
        setPages(newPages);
    };

    const handlePageFileChange = (index, field, file) => {
        const newPages = [...pages];
        newPages[index][field] = file;
        setPages(newPages);
    };

    const addPage = () => {
        setPages([...pages, { text: '', image: null, audio: null }]);
    };

    const removePage = (index) => {
        setPages(pages.filter((_, i) => i !== index));
    };

    const uploadFilesAndGetUrls = async () => {
        // Upload cover image
        let coverImageUrl = '';
        if (storyData.coverImage) {
            const coverRes = await uploadImage(storyData.coverImage);
            coverImageUrl = coverRes.data.url;
        }

        // Upload page files
        const processedPages = await Promise.all(pages.map(async (page) => {
            let imageUrl = '';
            let audioUrl = '';

            if (page.image instanceof File) {
                const imgRes = await uploadImage(page.image);
                imageUrl = imgRes.data.url;
            } else {
                imageUrl = page.image; // Assume it's already a URL if not a File
            }

            if (page.audio instanceof File) {
                const audioRes = await uploadAudio(page.audio);
                audioUrl = audioRes.data.url;
            } else {
                audioUrl = page.audio;
            }

            return {
                text: page.text,
                image: imageUrl,
                audio: audioUrl
            };
        }));

        return { coverImageUrl, processedPages };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { coverImageUrl, processedPages } = await uploadFilesAndGetUrls();

            const payload = {
                title: storyData.title,
                description: storyData.description,
                author: storyData.author,
                ageGroup: storyData.ageGroup,
                category: storyData.genre, // Mapping genre to category
                readingLevel: storyData.readingLevel,
                coverImage: coverImageUrl,
                pages: processedPages,
                tags: [storyData.genre, storyData.readingLevel]
            };

            await createStory(payload);
            alert('Story uploaded successfully!');
            navigate('/library'); // Redirect to library after success
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Failed to upload story: ' + (error.message || 'Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-story-page">
            <div className="container container-lg">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="upload-header">
                        <h1>Upload New Story</h1>
                        <p>Create an interactive storybook experience</p>
                    </div>

                    <form className="upload-form" onSubmit={handleSubmit}>
                        {/* Story Details */}
                        <div className="upload-section">
                            <h2>Story Details</h2>
                            <div className="upload-grid">
                                <Input
                                    label="Title"
                                    name="title"
                                    value={storyData.title}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Author"
                                    name="author"
                                    value={storyData.author}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <Input
                                label="Description"
                                name="description"
                                value={storyData.description}
                                onChange={handleChange}
                                required
                            />

                            <div className="upload-grid">
                                <div className="input-wrapper">
                                    <label className="input-label">Age Group</label>
                                    <select
                                        name="ageGroup"
                                        value={storyData.ageGroup}
                                        onChange={handleChange}
                                        className="upload-select"
                                        required
                                    >
                                        <option value="">Select...</option>
                                        {AGE_GROUPS.map(age => (
                                            <option key={age.value} value={age.value}>{age.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="input-wrapper">
                                    <label className="input-label">Reading Level</label>
                                    <select
                                        name="readingLevel"
                                        value={storyData.readingLevel}
                                        onChange={handleChange}
                                        className="upload-select"
                                        required
                                    >
                                        <option value="">Select...</option>
                                        {READING_LEVELS.map(level => (
                                            <option key={level.value} value={level.value}>{level.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="input-wrapper">
                                    <label className="input-label">Genre</label>
                                    <select
                                        name="genre"
                                        value={storyData.genre}
                                        onChange={handleChange}
                                        className="upload-select"
                                        required
                                    >
                                        <option value="">Select...</option>
                                        {GENRES.map(genre => (
                                            <option key={genre.value} value={genre.value}>{genre.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="input-wrapper">
                                <label className="input-label">Cover Image</label>
                                <input
                                    type="file"
                                    name="coverImage"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="upload-file-input"
                                    required={!storyData.coverImage}
                                />
                            </div>
                        </div>

                        {/* Pages */}
                        <div className="upload-section">
                            <div className="upload-section-header">
                                <h2>Story Pages</h2>
                                <Button type="button" onClick={addPage} size="sm">
                                    + Add Page
                                </Button>
                            </div>

                            {pages.map((page, index) => (
                                <div key={index} className="page-editor">
                                    <div className="page-editor-header">
                                        <h3>Page {index + 1}</h3>
                                        {pages.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removePage(index)}
                                            >
                                                Remove
                                            </Button>
                                        )}
                                    </div>

                                    <Input
                                        label="Page Text"
                                        value={page.text}
                                        onChange={(e) => handlePageChange(index, 'text', e.target.value)}
                                        placeholder="Enter the story text for this page..."
                                        required
                                    />

                                    <div className="upload-grid">
                                        <div className="input-wrapper">
                                            <label className="input-label">Page Image</label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handlePageFileChange(index, 'image', e.target.files[0])}
                                                className="upload-file-input"
                                                required={!page.image}
                                            />
                                        </div>

                                        <div className="input-wrapper">
                                            <label className="input-label">Audio Narration (Optional)</label>
                                            <input
                                                type="file"
                                                accept="audio/*"
                                                onChange={(e) => handlePageFileChange(index, 'audio', e.target.files[0])}
                                                className="upload-file-input"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="upload-actions">
                            <Button type="submit" size="lg" disabled={loading}>
                                {loading ? 'Uploading...' : 'Upload Story'}
                            </Button>
                            <Button type="button" variant="outline" size="lg" disabled={loading}>
                                Save as Draft
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default UploadStory;
