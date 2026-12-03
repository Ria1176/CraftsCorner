import { useDispatch, useSelector } from "react-redux";
import { getSpecificProducts } from "../../../redux/userHandle";
// import { getSpecificCustomers } from "../../../redux/userHandle";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { BlueButton, GreenButton } from "../../../utils/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import { useNavigate } from "react-router-dom";
import { updateStuff } from "../../../redux/userHandle";
import ShowCustomerSection from "./Seller_ShowCustomers";
import axios from "axios";
const REACT_APP_BASE_URL = "http://localhost:5000";
// import { ShowOrders } from "../pages/ShowOrders";

const PreparingSection = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const [selectedProductID, setSelectedProductID] = useState(null); // State to track selected product


    const { currentUser, specificProductData, responseSpecificProducts } = useSelector(state => state.user);
    

    // useEffect(() => {
    //     dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsBySeller"));
    // }, [dispatch, currentUser._id])

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsBySeller"));
        }
    }, [dispatch, currentUser?._id]);


    const productsColumns = [
        { id: 'name', label: 'Product Name', minWidth: 170 },
        { id: 'quantity', label: 'Product Quantity', minWidth: 100 },
        { id: 'category', label: 'Product Category', minWidth: 100 },
        { id: 'subcategory', label: 'Product SubCategory', minWidth: 100 },
    ]

    // Mod start RIA
    // const productsRows = Array.isArray(specificProductData) && specificProductData.length > 0
    //     ? specificProductData.map((product) => ({
    //         name: product.productName,
    //         quantity: product.quantity,
    //         category: product.category,
    //         subcategory: product.subcategory,
    //         id: product.productName,
    //         productID: product._id,
    //     }))
    //     : [];
    // Mod end RIA

    // const productsRows = Array.isArray(specificProductData) && specificProductData.length > 0
    // ? specificProductData
    //     .filter(product => product.orderStatus === "Processing") // ✅ Filter only "Processing" orders
    //     .map(product => ({
            
    //         name: product.productName,
    //         quantity: product.quantity,
    //         category: product.category,
    //         subcategory: product.subcategory,
    //         id: product.productName,
    //         productID: product._id,
    //         orderID: product.orderID,  // ✅ Include orderID for API call
    //     }))
    // : [];

    // const productsRows = Array.isArray(specificProductData) && specificProductData.length > 0
    // ? specificProductData
    //     .filter(product => product.orderStatus === "Processing") // ✅ Filter only "Processing" orders
    //     .map(product => {
    //         console.log("Product Data:", product); // ✅ Debugging: Check if orderID exists
    //         return {
    //             name: product.productName,
    //             quantity: product.quantity,
    //             category: product.category,
    //             subcategory: product.subcategory,
    //             id: product.productName,
    //             productID: product._id,
    //             orderID: product.orderID,  // ✅ Ensure orderID is mapped
    //         };
    //     })
    // : [];

    const productsRows = Array.isArray(specificProductData) && specificProductData.length > 0
    ? specificProductData
        .filter(product => product.orderStatus === "Processing")
        .map(product => {
            // console.log("Product Data:", product); // ✅ Debugging
            return {
                name: product.productName,
                quantity: product.quantity,
                category: product.category,
                subcategory: product.subcategory,
                id: product.productName,
                productID: product._id,
                orderID: product._id,  // ✅ Use `_id` instead of `orderID`
            };
        })
    : [];

    const ProductsButtonHaver = ({ row }) => {
        const dispatch = useDispatch();


        const handleComplete = async () => {
            try {
                if (!row.orderID) {
                    console.error("Order ID is missing!");
                    return;
                }
                
                const updateFields = { orderStatus: "Completed" }; // Updating order status
                console.log("fields: ", JSON.stringify(updateFields));
                console.log("orderID: ", row.orderID);
                dispatch(updateStuff(updateFields, row.orderID, "complete"));
                // // API Call
                // const result = await axios.put(
                //     `${REACT_APP_BASE_URL}/orderComplete/${row.orderID}`, // Updated route name
                //     updateFields,
                //     { headers: { 'Content-Type': 'application/json' } }
                // );
        
                // console.log("API Response:", result.data);
        
                // if (result.data.message) {
                //     console.error("Update Failed:", result.data.message);
                // } else {
                //     dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsBySeller"));
                // }
        
            } catch (error) {
                console.error("Error updating order status:", error);
            }
        };
        
        
        return (
            <>
                <BlueButton
                    onClick={() => {
                        navigate("/Seller/orders/product/" + row.productID)
                    }}
                >
                    View Product
                </BlueButton >
                {/* <GreenButton onClick={handleComplete}>
                    Complete
                    {/* http://localhost:5000/completeOrder/67c313a0c0e7c7bb0104ae92 This is called on click for update order status */}
                {/* </GreenButton> */} 

                {/* previous complete button code comment start */}
                {/* <GreenButton onClick={handleComplete}
                    // onClick={() => {
                    //    // navigate("/Seller/orders/customer/" + row.customerID)
                    //  //  <ShowCustomerSection />
                        
                    
                    //     console.log("show")
                    // }}
                >
                    Complete
                </GreenButton > */}
                {/* previous complete button code comment end */}
            </>
        );
    };

    return (
        <>
            {responseSpecificProducts ?
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                    <GreenButton
                        variant="contained"
                        onClick={() => navigate("/Seller/addproduct")}
                    >
                        Add Products
                    </GreenButton>
                </Box>
                :
                <>
                    <Typography variant="h5" gutterBottom>
                        Products List:
                    </Typography>

                    <TableTemplate buttonHaver={ProductsButtonHaver} columns={productsColumns} rows={productsRows} />
                </>
            }

  
        </>
    )
}

export default PreparingSection
















