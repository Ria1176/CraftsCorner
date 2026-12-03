import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { BlueButton } from "../../../utils/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import { useNavigate } from "react-router-dom";
import { getSpecificProducts } from "../../../redux/userHandle";  // Reusing the same action

const DeliverySection = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const [deliveryOrders, setDeliveryOrders] = useState([]);

    const { currentUser, specificProductData } = useSelector(state => state.user);
    
    // Fetch preparing orders on load
    useEffect(() => {
        dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsBySeller"));
    }, [dispatch, currentUser._id]);

    useEffect(() => {
        // Check and move orders to delivery section after 5 minutes
        if (Array.isArray(specificProductData)) {
            specificProductData.forEach((product) => {
                const alreadyMoved = deliveryOrders.some(deliveryProduct => deliveryProduct._id === product._id);

                if (!alreadyMoved) {
                    setTimeout(() => {
                        setDeliveryOrders((prev) => [...prev, product]);
                    }, 10000);  // 5 minutes
                }
            });
        }
    }, [specificProductData, deliveryOrders]);

    const deliveryColumns = [
        { id: 'name', label: 'Product Name', minWidth: 170 },
        { id: 'quantity', label: 'Product Quantity', minWidth: 100 },
        { id: 'category', label: 'Product Category', minWidth: 100 },
        { id: 'subcategory', label: 'Product SubCategory', minWidth: 100 },
    ];

    const deliveryRows = deliveryOrders.map((product) => ({
        name: product.productName,
        quantity: product.quantity,
        category: product.category,
        subcategory: product.subcategory,
        id: product.productName,
        productID: product._id,
    }));

    const DeliveryButtonHaver = ({ row }) => {
        return (
            <>
                <BlueButton
                    onClick={() => {
                        navigate("/Seller/orders/product/" + row.productID);
                    }}
                >
                    View Product
                </BlueButton>
            </>
        );
    };

    return (
        <>
            <Typography variant="h5" gutterBottom>
                Out for Delivery Products:
            </Typography>

            {deliveryOrders.length > 0 ? (
                <TableTemplate buttonHaver={DeliveryButtonHaver} columns={deliveryColumns} rows={deliveryRows} />
            ) : (
                <Typography>No products out for delivery yet.</Typography>
            )}
        </>
    );
};

export default DeliverySection;
