import { createContext, useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '@utils/storage';
import * as childApi from '@api/child.api';

export const ChildContext = createContext(null);

const ACTIVE_CHILD_KEY = 'antigravity_active_child';

export const ChildProvider = ({ children }) => {
    const [activeChild, setActiveChild] = useState(null);
    const [childrenList, setChildrenList] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load active child from localStorage on mount
    useEffect(() => {
        const savedChild = getStorageItem(ACTIVE_CHILD_KEY);
        if (savedChild) {
            setActiveChild(savedChild);
        }
    }, []);

    // Fetch all children
    const fetchChildren = async () => {
        setLoading(true);
        try {
            const data = await childApi.getChildren();
            setChildrenList(data.children || []);

            // If no active child but children exist, set first as active
            if (!activeChild && data.children?.length > 0) {
                selectChild(data.children[0]);
            }

            return { success: true, children: data.children };
        } catch (error) {
            return { success: false, error: error.message || 'Failed to fetch children' };
        } finally {
            setLoading(false);
        }
    };

    // Select active child
    const selectChild = (child) => {
        setActiveChild(child);
        setStorageItem(ACTIVE_CHILD_KEY, child);
    };

    // Create new child
    const createChild = async (childData) => {
        try {
            const data = await childApi.createChild(childData);
            const newChild = data.child;

            setChildrenList((prev) => [...prev, newChild]);

            // If this is the first child, make it active
            if (childrenList.length === 0) {
                selectChild(newChild);
            }

            return { success: true, child: newChild };
        } catch (error) {
            return { success: false, error: error.message || 'Failed to create child' };
        }
    };

    // Update child
    const updateChild = async (childId, childData) => {
        try {
            const data = await childApi.updateChild(childId, childData);
            const updatedChild = data.child;

            setChildrenList((prev) =>
                prev.map((child) => (child._id === childId ? updatedChild : child))
            );

            // Update active child if it's the one being updated
            if (activeChild?._id === childId) {
                selectChild(updatedChild);
            }

            return { success: true, child: updatedChild };
        } catch (error) {
            return { success: false, error: error.message || 'Failed to update child' };
        }
    };

    // Delete child
    const deleteChild = async (childId) => {
        try {
            await childApi.deleteChild(childId);

            setChildrenList((prev) => prev.filter((child) => child._id !== childId));

            // If deleted child was active, clear or select another
            if (activeChild?._id === childId) {
                const remaining = childrenList.filter((child) => child._id !== childId);
                selectChild(remaining.length > 0 ? remaining[0] : null);
            }

            return { success: true };
        } catch (error) {
            return { success: false, error: error.message || 'Failed to delete child' };
        }
    };

    // Add child to list (helper for external components)
    const addChild = (child) => {
        setChildrenList((prev) => [...prev, child]);

        // If this is the first child, make it active
        if (childrenList.length === 0) {
            selectChild(child);
        }
    };

    const value = {
        activeChild,
        childrenList,
        loading,
        selectChild,
        fetchChildren,
        createChild,
        updateChild,
        deleteChild,
        addChild, // Add this to the exported value
    };

    return <ChildContext.Provider value={value}>{children}</ChildContext.Provider>;
};
