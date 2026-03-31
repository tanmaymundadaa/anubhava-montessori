import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Home/Components/footer/Footer';
import './Gallery.css';

const Gallery = () => {
    const scrollRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    const albums = [
        {
            id: 'earth-day-2024',
            title: 'Earth Day Celebration',
            description: 'Nurturing little hands to care for our planet.',
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2626&auto=format&fit=crop',
        },
        {
            id: 'summer-camp-activities',
            title: 'Summer Discovery Camp',
            description: 'A season of joy, exploration, and new friendships.',
            image: 'https://images.unsplash.com/photo-1472162072142-d5af0b3cae39?q=80&w=2670&auto=format&fit=crop',
        },
        {
            id: 'montessori-work-cycle',
            title: 'The Joy of Work',
            description: 'Capturing moments of deep concentration and mastery.',
            image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=2572&auto=format&fit=crop',
        },
        {
            id: 'foundation-day',
            title: 'Anubhava Foundation Day',
            description: 'Celebrating our journey of creating a home for learning.',
            image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2670&auto=format&fit=crop',
        },
    ];

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const highlights = [
        {
            title: "First Steps of Independence",
            text: "Watching a child master a task for the first time is magic. Our gallery captures these quiet victories.",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2640&auto=format&fit=crop"
        },
        {
            title: "Nature's Little Explorers",
            text: "From gardening to bug-watching, we believe the outdoors is the greatest classroom.",
            image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2670&auto=format&fit=crop"
        },
        {
            title: "Community & Belonging",
            text: "At Anubhava, every child finds their tribe. These smiles are the heartbeat of our school.",
            image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2684&auto=format&fit=crop"
        },
        {
            title: "The Art of Concentration",
            text: "Montessori materials invite focus. See the intensity and pride in every movement.",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2670&auto=format&fit=crop"
        },
        {
            title: "Creative Expression",
            text: "Art is a journey of discovery. We encourage every child to paint their world.",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2671&auto=format&fit=crop"
        },
        {
            title: "Curiosity Unleashed",
            text: "Questions are the beginning of wisdom. Our environment fosters a lifelong love for learning.",
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2622&auto=format&fit=crop"
        }
    ];

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            if (isMobile) {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % highlights.length);
            } else {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(highlights.length / 3));
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [isPaused, highlights.length, isMobile]);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        if (isMobile) {
            const card = scrollContainer.querySelector('.highlight-card');
            if (card) {
                const totalCardWidth = card.clientWidth + 20; // 70% width + 20px gap
                scrollContainer.scrollTo({
                    left: currentIndex * totalCardWidth,
                    behavior: 'smooth'
                });
            }
        } else {
            const scrollAmount = scrollContainer.clientWidth;
            scrollContainer.scrollTo({
                left: currentIndex * scrollAmount,
                behavior: 'smooth'
            });
        }
    }, [currentIndex, isMobile]);

    const scrollManual = (direction) => {
        const maxIndex = isMobile ? highlights.length : Math.ceil(highlights.length / 3);
        if (direction === 'left') {
            setCurrentIndex((prev) => (prev === 0 ? maxIndex - 1 : prev - 1));
        } else {
            setCurrentIndex((prev) => (prev + 1) % maxIndex);
        }
    };

    return (
        <div className="gallery-main">
            <Navbar />

            {/* Hero Section */}
            <header className="gallery-header">
                <h1 className="gallery-title">Capturing <span>Magic</span></h1>
                <p className="gallery-subtitle">A window into the world of discovery, growth, and joy at Anubhava Montessori.</p>
            </header>

            {/* Carousel Highlights Section */}
            <section className={`highlights-section ${isMobile ? 'mobile-mode' : 'slide-mode'}`}>
                <div className="carousel-container">
                    <button className="nav-btn prev" onClick={() => scrollManual('left')}>
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    
                    <div 
                        className="horizontal-scroll-wrapper" 
                        ref={scrollRef}
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div className="horizontal-scroll-content">
                            {highlights.map((item, index) => {
                                const isActive = isMobile && index === currentIndex;
                                return (
                                    <div key={index} className={`highlight-card ${index % 2 === 0 ? 'up' : 'down'} ${isActive ? 'active' : ''}`}>
                                        <div className="highlight-image-wrapper">
                                            <img src={item.image} alt={item.title} loading="lazy" />
                                        </div>
                                        <div className="highlight-text">
                                            <h3>{item.title}</h3>
                                            <p>{item.text}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <button className="nav-btn next" onClick={() => scrollManual('right')}>
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>
            </section>

            {/* Emotional Connection Section */}
            <section className="emotional-section">
                <div className="emotional-content">
                    <div className="emotional-text-block">
                        <h2>"The child is both a hope and a promise for mankind."</h2>
                        <p>- Maria Montessori</p>
                        <hr />
                        <p className="emotional-desc">
                            Every photograph here tells a story of a child finding their voice, 
                            mastering their hands, and opening their heart to the world. 
                            It's not just a gallery; it's a testament to the potential within 
                            every little soul that walks through our doors.
                        </p>
                    </div>
                </div>
            </section>

            {/* Albums Grid Section */}
            <section className="albums-section">
                <div className="albums-header">
                    <h2>Explore Our Albums</h2>
                    <p>Dive deeper into our special events and daily life.</p>
                </div>
                <div className="albums-grid">
                    {albums.map((album) => (
                        <Link to={`/gallery/${album.id}`} key={album.id} className="album-card">
                            <div className="album-image-wrapper">
                                <img src={album.image} alt={album.title} />
                                <div className="album-overlay">
                                    <span className="view-link">View Album <i className="fas fa-chevron-right"></i></span>
                                </div>
                            </div>
                            <div className="album-info">
                                <h3>{album.title}</h3>
                                <p>{album.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Gallery;