import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Home/Components/footer/Footer';
import './AlbumDetail.css';

const AlbumDetail = () => {
    const { albumId } = useParams();

    const albumData = {
        'earth-day-2024': {
            title: 'Earth Day Celebration',
            images: [
                'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2626&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1545239351-ef35f43d514b?q=80&w=2574&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=2683&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2564&auto=format&fit=crop',
            ]
        },
        'summer-camp-activities': {
            title: 'Summer Discovery Camp',
            images: [
                'https://images.unsplash.com/photo-1472162072142-d5af0b3cae39?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2670&auto=format&fit=crop',
            ]
        },
        'montessori-work-cycle': {
            title: 'The Joy of Work',
            images: [
                'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=2572&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2672&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2622&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2640&auto=format&fit=crop',
            ]
        },
        'foundation-day': {
            title: 'Anubhava Foundation Day',
            images: [
                'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1505373633569-e74f1d24fc61?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1464347744102-11db6282f854?q=80&w=2570&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1496337589254-7e19d01cedf8?q=80&w=2670&auto=format&fit=crop',
            ]
        }
    };

    const currentAlbum = albumData[albumId] || { title: 'Album Not Found', images: [] };

    return (
        <div className="album-detail-container">
            <Navbar />
            <div className="album-detail-content">
                <Link to="/gallery" className="back-link">
                    <i className="fas fa-arrow-left"></i> Back to Gallery
                </Link>
                <h1>{currentAlbum.title}</h1>
                <div className="image-grid">
                    {currentAlbum.images.map((img, index) => (
                        <div key={index} className="album-image-card">
                            <img src={img} alt={`${currentAlbum.title} ${index + 1}`} />
                        </div>
                    ))}
                    {currentAlbum.images.length === 0 && <p>No images found in this album.</p>}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AlbumDetail;
