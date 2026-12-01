import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Modal from 'react-modal';
import { useToast } from './Toast';
import ConfirmDialog from './ConfirmDialog';
import Loader, { SkeletonRow } from './Loader';

// Set the app element for accessibility
Modal.setAppElement('#root'); // Adjust this based on your app's root ID

function CollectionDetails() {
    const { name } = useParams(); 
    const [collection, setCollection] = useState(null); 
    const [error, setError] = useState(null);
    const [newDocument, setNewDocument] = useState({}); // For new document form
    const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
    const [isLoading, setIsLoading] = useState(true);
    const [documentToDelete, setDocumentToDelete] = useState(null);
    const toast = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCollectionDetails = async () => {
            try {
                const response = await api.get(`/api/collections/${name}`);
                setCollection(response.data); 
            } catch (err) {
                console.error(err);
                setError(err);
                toast.error(err.message || 'Failed to fetch collection details');
            } finally {
                setIsLoading(false);
            }
        };

        if (name) {
            fetchCollectionDetails();
        }
    }, [name, toast]);

    const confirmDelete = async () => {
        if (!documentToDelete) return;
        try {
            const response = await api.post(`/api/collections/${name}/delete`, { id: documentToDelete });
            toast.success(response.data.message || 'Document deleted'); 
            
            // Re-fetch the collection data after deletion
            const updatedResponse = await api.get(`/api/collections/${name}`);
            setCollection(updatedResponse.data); 
        } catch (error) {
            toast.error('Error deleting document: ' + (error.response?.data?.message || error.message));
        } finally {
            setDocumentToDelete(null);
        }
    };

    const handleDeleteClick = (id) => {
        setDocumentToDelete(id);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewDocument(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleCreateDocument = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(`/api/collections/${name}/add`, newDocument);
            toast.success(response.data.message || 'Document created successfully');
            
            // Re-fetch the collection data after creation
            const updatedResponse = await api.get(`/api/collections/${name}`);
            setCollection(updatedResponse.data); // Update the state with new data
            setNewDocument({}); // Reset form
            closeModal(); // Close the modal
        } catch (error) {
            toast.error('Error creating document: ' + (error.response?.data?.message || error.message));
        }
    };

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
    const modal = document.querySelector('.modal');
    modal.classList.add('exit'); // Add exit class for sliding out animation
    setTimeout(() => {
        setIsModalOpen(false); // Close modal after animation finishes
        modal.classList.remove('exit'); // Remove exit class after closing
    }, 500); // Match the duration of the slide out animation (0.5s)
};


    // Function to trigger the export
    const handleExport = async () => {
        try {
            // Trigger the export route to download the Excel file
            const response = await api.get(`/api/collections/${name}/export`, {
                responseType: 'blob', // Important to set the response type as blob for file download
            });

            // Create a link to download the file
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${name}.xlsx`); // File name for the downloaded file
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.success('Export downloaded successfully!');
        } catch (error) {
            toast.error('Error exporting documents: ' + (error.response?.data?.message || error.message));
        }
    };

    if (error) {
        return <div className="error-message">Error: {error.message}</div>;
    }

    if (isLoading && !collection) {
        return <Loader text="Завантаження колекції..." />;
    }

    return (
        <div className='collection-details-container'>
            <div className='link'>
                <Link to={'/collections'}>Return to collections</Link>
            </div>
            <h2>Облік засобів радіозв'язку в : {collection.title} групі</h2>

            <div className="details-and-form-container">
                <div className='details-and-form-container-table'>
                    <table>
                        <thead>
                            <tr>
                                {Object.keys(collection.documents[0]).filter(key => key !== '_id').map((key) => (
                                    <th key={key}>{key}</th>
                                ))}
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && collection.documents.length === 0 ? (
                                <>
                                    <SkeletonRow columns={Object.keys(collection.documents[0] || {}).length + 1} />
                                    <SkeletonRow columns={Object.keys(collection.documents[0] || {}).length + 1} />
                                    <SkeletonRow columns={Object.keys(collection.documents[0] || {}).length + 1} />
                                </>
                            ) : (
                                collection.documents.map((document) => (
                                    <tr key={document._id}>
                                        {Object.values(document).filter((value, index) => index !== 0).map((value, index) => (
                                            <td key={index}>{value}</td>
                                        ))}
                                        <td className='link'>
                                            <Link to={`/collections/${name}/edit/${document._id}`}>Edit</Link>
                                        </td>
                                        <td className='details-and-form-container-table-delete'>
                                            <button className="delete-btn" onClick={() => handleDeleteClick(document._id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className='edit-details-container'>
                    <button onClick={openModal}>Create New Document</button>
                    <Modal
                        isOpen={isModalOpen}
                        onRequestClose={closeModal}
                        contentLabel="Add New Document"
                        className="modal"
                        overlayClassName="overlay"
                    >
                        <h2>Add New Document</h2>
                        <form onSubmit={handleCreateDocument}>
                            {Object.keys(collection.documents[0]).filter(key => key !== '_id').map((field) => (
                                <div key={field}>
                                    <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                    <input 
                                        type="text" 
                                        id={field} 
                                        name={field} 
                                        value={newDocument[field] || ''} 
                                        onChange={handleInputChange} 
                                        required
                                    />
                                </div>
                            ))}
                            <button className='edit-details-container-submit-btn' type="submit">Create Document</button>
                            <button className='edit-details-container-close-btn' type="button" onClick={closeModal}>Close</button>
                        </form>
                    </Modal>

                    <button className='edit-details-container-export-btn' onClick={handleExport}>Save as XLSX</button>
                </div>
            </div>

            <ConfirmDialog 
                isOpen={!!documentToDelete} 
                title="Delete Document" 
                message="Are you sure you want to delete this document? This action cannot be undone." 
                onConfirm={confirmDelete} 
                onCancel={() => setDocumentToDelete(null)} 
            />
        </div>
    );
}

export default CollectionDetails;
