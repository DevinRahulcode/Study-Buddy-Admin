import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ESAD.css';

const ESAD = () => {
    // State for the form inputs
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);

    // State to store and display the list of esads
    const [esadList, setEsadList] = useState([]);

    // --- NEW: State to track if we are in "edit" mode ---
    const [editingId, setEditingId] = useState(null);

    // State for loading and feedback messages
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const API_URL = 'http://localhost:8080/api/esad';

    // --- Fetch all ESADs from the backend ---
    const fetchEsads = async () => {
        try {
            const response = await axios.get(`${API_URL}/all`);
            setEsadList(response.data);
        } catch (error) {
            console.error("Error fetching ESADs:", error);
            setMessage('Failed to fetch data.');
        }
    };

    useEffect(() => {
        fetchEsads();
    }, []);

    // --- NEW: Function to clear the form and exit edit mode ---
    const resetForm = () => {
        setTitle('');
        setFile(null);
        setEditingId(null);
        // Safely clear the file input value
        const fileInput = document.getElementById('file-input');
        if (fileInput) {
            fileInput.value = null;
        }
    };

    // --- UPDATED: Handle both Create and Update submissions ---
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!title) {
            setMessage('Please provide a title.');
            return;
        }
        // For new uploads, a file is required. For updates, it's optional.
        if (!editingId && !file) {
            setMessage('Please provide a file to upload.');
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        if (file) { // Only append file if one is selected
            formData.append('file', file);
        }

        setLoading(true);
        setMessage('');

        try {
            let response;
            if (editingId) {
                // --- UPDATE LOGIC ---
                response = await axios.put(`${API_URL}/update/${editingId}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setMessage(`Successfully updated "${response.data.title}"!`);
            } else {
                // --- CREATE LOGIC ---
                response = await axios.post(`${API_URL}/create`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setMessage(`Successfully uploaded "${response.data.fileName}"!`);
            }

            resetForm();
            fetchEsads(); // Refresh the list

        } catch (error) {
            console.error("Error submitting form:", error);
            setMessage('Operation failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // --- NEW: Function to handle entering edit mode ---
    const handleEdit = (esad) => {
        setEditingId(esad.id);
        setTitle(esad.title);
        setMessage(`Editing "${esad.title}". Select a new file if you wish to replace it.`);
        window.scrollTo(0, 0); // Scroll to the top to see the form
    };

    // --- NEW: Function to handle deletion ---
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await axios.delete(`${API_URL}/delete/${id}`);
                setMessage('Item deleted successfully.');
                fetchEsads(); // Refresh the list
            } catch (error) {
                console.error("Error deleting item:", error);
                setMessage('Failed to delete item.');
            }
        }
    };

    return (
        <div className="esad-container">
            <h1>ESAD Content Management</h1>

            <div className="form-card">
                {/* --- Form title changes based on mode --- */}
                <h2>{editingId ? 'Update Content' : 'Upload New Content'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter content title"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="file-input">File (Optional for update)</label>
                        <input
                            type="file"
                            id="file-input"
                            onChange={(e) => setFile(e.target.files[0])}
                            // File is not required when editing
                            required={!editingId}
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : (editingId ? 'Update Content' : 'Upload Content')}
                        </button>
                        {/* --- NEW: Cancel button for edit mode --- */}
                        {editingId && (
                            <button type="button" className="cancel-btn" onClick={resetForm}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
                {message && <p className="message">{message}</p>}
            </div>

            <div className="list-card">
                <h2>Existing Content</h2>
                <div className="esad-list">
                    {esadList.length > 0 ? (
                        esadList.map((esad) => (
                            <div key={esad.id} className="esad-item">
                                <div className="item-details">
                                    <h3>{esad.title}</h3>
                                    <p>{esad.fileName}</p>
                                </div>
                                {/* --- NEW: Action Buttons --- */}
                                <div className="action-buttons">
                                    <button className="edit-btn" onClick={() => handleEdit(esad)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDelete(esad.id)}>Delete</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No content has been uploaded yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ESAD;