import React, { useState } from 'react';

const slides = [
    {
        src: 'https://m.media-amazon.com/images/I/91yFBEVUnTL._SX679_.jpg',
        captionTitle: 'First slide label',
        captionText: 'Nulla vitae elit libero, a pharetra augue mollis interdum.'
    },
    {
        src: 'https://www.tribesindia.com/wp-content/uploads/2021/12/1TGADCTRJ04021-1.jpg',
        captionTitle: 'Second slide label',
        captionText: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        src: 'https://m.media-amazon.com/images/I/91SUWcO+VML._SX679_.jpg',
        captionTitle: 'Third slide label',
        captionText: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur.'
    }
];

const Carousel = ({ width = 900, height = 500 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? slides.length - 1 : prevIndex - 1
        );
    };

    return (
        <div
            className="relative overflow-hidden mx-auto rounded-lg shadow-lg"
            style={{
                width: `${width}px`,
                height: `${height}px`,
                position: 'relative'
            }}
        >
            {/* Slides Container */}
            <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                    transform: `translateX(-${currentIndex * 100}%)`,
                    display: 'flex',
                    width: `${slides.length * 100}%`,
                    height: '100%'
                }}
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        style={{
                            width: `${width}px`,
                            height: `${height}px`,
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative'
                        }}
                    >
                        <img
                            src={slide.src}
                            alt={`Slide ${index + 1}`}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'fill'
                            }}
                        />
                        {/* Caption */}
                        <div
                            style={{
                                position: 'absolute',
                                bottom: 0,
                                width: '100%',
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                color: 'white',
                                padding: '10px',
                                textAlign: 'center'
                            }}
                        >
                            <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{slide.captionTitle}</h3>
                            <p style={{ margin: 0, fontSize: '0.875rem' }}>{slide.captionText}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={prevSlide}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '10px',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '35px',
                    height: '35px',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    zIndex: 10
                }}
            >
                ❮
            </button>
            <button
                onClick={nextSlide}
                style={{
                    position: 'absolute',
                    top: '50%',
                    right: '10px',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '35px',
                    height: '35px',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    zIndex: 10
                }}
            >
                ❯
            </button>

            {/* Dots */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '8px'
                }}
            >
                {slides.map((_, index) => (
                    <div
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            backgroundColor: currentIndex === index ? 'white' : 'gray',
                            cursor: 'pointer'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;

