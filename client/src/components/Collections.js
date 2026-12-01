import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Loader, { SkeletonCard } from './Loader';

function Collections() {
    const [collections, setCollections] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCollections = async () => {
            try {
                const res = await api.get('/api/collections'); 
                setCollections(res.data.collections); 
            } catch (error) {
                console.error('Error fetching collections:', error); 
            } finally {
                setIsLoading(false);
            }
        };
        fetchCollections();
    }, []);

    return (
        <div className='collections-container'>
            <Link to={`/login`} className='return-link'>&larr; Return to login</Link>
            <h2>Список підрозділів до обліку засобів радіозв'язку</h2>
            
            {isLoading ? (
                <ul style={{ padding: 0 }}>
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </ul>
            ) : collections.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No collections found.</p>
            ) : (
                <ul style={{ padding: 0 }}>
                    {collections.map((collection) => (
                        <li key={collection.info.uuid}>
                            <Link to={`/collections/${collection.name}`}>{collection.title || collection.name}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Collections;
