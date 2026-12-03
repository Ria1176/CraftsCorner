import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
    const { productId } = useParams(); // Retrieve productId from the URL
    const [stock, setStock] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [product, setProduct] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        // Fetch product details and stock
        const fetchProductDetails = async () => {
            try {
                const response = await axios.get(`/api/products/${productId}`);
                setProduct(response.data);
                setStock(response.data.stock);
            } catch (error) {
                console.error('Error fetching product details:', error);
                setError('Failed to load product details.');
            }
        };

        fetchProductDetails();
    }, [productId]);

    const handleAddToCart = async () => {
        try {
            const response = await axios.post('/api/cart', {
                productId,
                quantity,
            });
            alert('Added to cart successfully!');
        } catch (error) {
            console.error('Error adding to cart:', error);
            setError('Failed to add to cart.');
        }
    };

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>{product.productName}</h1>
            <p>Description: {product.description}</p>
            <p>Price: ${product.price}</p>
            <p>Stock Available: {stock}</p>
            <input
                type="number"
                value={quantity}
                min="1"
                max={stock}
                onChange={(e) => setQuantity(Number(e.target.value))}
            />
            <button
                onClick={handleAddToCart}
                disabled={quantity > stock || stock === 0}
            >
                {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
};

export default ProductDetails;
