import axiosInstance from './axiosInstance';

// Upload image file
export const uploadImage = async (file, onUploadProgress) => {
    try {
        const formData = new FormData();
        formData.append('image', file);

        const response = await axiosInstance.post('/upload/image', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onUploadProgress) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onUploadProgress(percentCompleted);
                }
            },
        });

        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to upload image' };
    }
};

// Upload audio file
export const uploadAudio = async (file, onUploadProgress) => {
    try {
        const formData = new FormData();
        formData.append('audio', file);

        const response = await axiosInstance.post('/upload/audio', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onUploadProgress) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onUploadProgress(percentCompleted);
                }
            },
        });

        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to upload audio' };
    }
};

// Upload multiple files
export const uploadMultipleFiles = async (files, type = 'image', onUploadProgress) => {
    try {
        const formData = new FormData();
        files.forEach((file) => {
            formData.append('files', file);
        });
        formData.append('type', type);

        const response = await axiosInstance.post('/upload/multiple', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onUploadProgress) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onUploadProgress(percentCompleted);
                }
            },
        });

        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to upload files' };
    }
};

// Delete uploaded file
export const deleteFile = async (fileUrl) => {
    try {
        const response = await axiosInstance.delete('/upload/file', {
            data: { fileUrl },
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete file' };
    }
};
