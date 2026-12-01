import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from './Toast';
import Loader from './Loader';

function EditDetails() {
    const { collectionName, id } = useParams();  
    const [document, setDocument] = useState(null);  
    const [formData, setFormData] = useState({});  
    const [error, setError] = useState(null);  
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const toast = useToast();
    const navigate = useNavigate();

    // Fetch document when component loads
    useEffect(() => {
        const fetchDocument = async () => {
            setIsFetching(true);
            try {
                // Call the API to fetch the document
                const response = await api.get(`/api/collections/${collectionName}/edit?id=${id}`);
                setDocument(response.data.document);  // Set the fetched document in state
                setFormData(response.data.document);  // Pre-fill the form with the document data
            } catch (err) {
                console.error(err);
                setError(err);
                toast.error('Failed to fetch document details');
            } finally {
                setIsFetching(false);
            }
        };

        if (id && collectionName) {
            fetchDocument();  // Fetch document if there's a valid ID and collection name
        }
    }, [id, collectionName]);

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // Handle form submission to update the document
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            // Call the API to update the document
            const response = await api.post(`/api/collections/${collectionName}/update`, formData);
            // If successful, navigate back to the collection view
            if (response.status === 200) {
                toast.success('Document updated successfully!');
                navigate(`/collections/${collectionName}`);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Error updating document');
            setError(err);
        } finally {
            setIsLoading(false);
        }
    };

    if (error) {
        return <div className="error-message">Error: {error.message}</div>;
    }

    if (isFetching || !document) {
        return <Loader text="Завантаження документа..." />;
    }

    return (
        <div className="edit-details-container">
            <div className='link'>
                <Link to={`/collections/${collectionName}`}>Return to collection</Link>
            </div>
            <h2>Edit Document</h2> 
            
            <form onSubmit={handleSubmit}>
                <div className="edit-details-container-form"> 
                    {Object.keys(document).filter(key => key !== '_id').map((key) => (
                    <div key={key}>
                        <label>{key}:</label>
                        <div>
                            <input
                            type="text"
                            name={key}
                            value={formData[key] || ''}  
                            onChange={handleInputChange}
                        />
                        </div>
                    </div>
                ))}</div>
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
            
        </div>
    );
}

export default EditDetails;
