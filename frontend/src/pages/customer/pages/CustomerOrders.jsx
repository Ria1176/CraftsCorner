import React, { useEffect, useState } from 'react';
import Menu from '@mui/material/Menu';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { listClasses } from '@mui/material/List';
import Typography from '@mui/material/Typography';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { getSpecificProducts } from '../../../redux/userHandle';
import { getSpecificCustomers } from '../../../redux/userHandle';
import { setRecommendedProducts } from '../../../redux/userSlice';

const CustomerOrders = () => {

    const dispatch = useDispatch()

    const { currentUser, loading, specificProductData, responseSpecificProducts } = useSelector(state => state.user);
    const { loading1, specificCustomerData, responseSpecificCustomers } = useSelector(state => state.user);
    //recommend code start
    const [orderedCategories, setOrderedCategories] = useState([]);
    const [recommendedProducts, setRecommendedProducts] = useState([]);
    //recommend code end

    // Track previous orders
    const [previousOrders, setPreviousOrders] = useState([]);

    useEffect(() => {
        dispatch(getSpecificProducts(currentUser._id, "getOrderedProductsByCustomer"));
    }, [dispatch, currentUser]);

    useEffect(() => {
        dispatch(getSpecificCustomers(currentUser._id, "getOrderedProductsByCustomer"));
    }, [dispatch, currentUser]);

        // Detect new orders and decrease stock
        useEffect(() => {
            if (specificProductData.length > 0) {
                // Find newly added products that were not in previousOrders
                const newOrders = specificProductData.filter(product =>
                    !previousOrders.some(prev => prev._id === product._id)
                );
    
                if (newOrders.length > 0) {
                    newOrders.forEach(product => {
                        decreaseStock(product._id, product.quantity);
                    });
    
                    // Update previousOrders state to avoid duplicate stock decrease
                    setPreviousOrders(specificProductData);
                }
            }
        }, [specificProductData]);

        //recommend code start
        useEffect(() => {
            if (specificProductData.length > 0) {
                // Extract unique categories from ordered products
                const categories = [...new Set(specificProductData.map(p => p.category))];
                setOrderedCategories(categories);
            }
        }, [specificProductData]);



        useEffect(() => {
            if (orderedCategories.length > 0) {
                const fetchRecommendedProducts = async () => {
                    try {
                        const response = await fetch(`/api/products/recommendations`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ categories: orderedCategories })
                        });
        
                        if (!response.ok) {
                            throw new Error("Failed to fetch recommendations");
                        }
        
                        const data = await response.json();
                        dispatch(setRecommendedProducts(data)); // Dispatch to Redux
                    } catch (error) {
                        console.error("Error fetching recommended products:", error);
                    }
                };
        
                fetchRecommendedProducts();
            }
        }, [orderedCategories]);
        //recommend code end
    
        // Function to call backend API to decrease stock
        const decreaseStock = async (productId, quantity) => {
            try {
                const response = await fetch(`/api/products/decreaseStock`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId, quantity })
                });
    
                if (!response.ok) {
                    throw new Error("Stock update failed");
                }
            } catch (error) {
                console.error("Error decreasing stock:", error);
            }
        };

    const sortOptions = [
        { value: 'oldest', label: 'Oldest' },
        { value: 'newest', label: 'Newest' }
    ];

    const [open, setOpen] = useState(null);
    const [selectedOption, setSelectedOption] = useState('newest');

    const handleOpen = (event) => {
        setOpen(event.currentTarget);
    };

    const handleClose = () => {
        setOpen(null);
    };

    const handleMenuItemClick = (value) => {
        setSelectedOption(value);
        handleClose();
    };

    return (
        <>
            {loading ?
                <h1>
                    Loading...
                </h1>
                :
                <>
                    {responseSpecificProducts ?
                        <h1>
                            No Orders Till Now
                        </h1>
                        :
                        <Container>
                            <Typography sx={{ fontSize: 40, textAlign: "center" }}>
                                My Orders
                            </Typography>
                            <Stack
                                direction="row"
                                alignItems="center"
                                flexWrap="wrap-reverse"
                                justifyContent="flex-end"
                                sx={{ mb: 5 }}
                            >
                                <Stack direction="row" spacing={1} flexShrink={0} sx={{ my: 1 }}>
                                    <Button
                                        disableRipple
                                        color="inherit"
                                        onClick={handleOpen}
                                        endIcon={open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                                    >
                                        Sort By:&nbsp;
                                        <Typography component="span" variant="subtitle2" sx={{ color: 'text.secondary' }}>
                                            {sortOptions.find(option => option.value === selectedOption)?.label}
                                        </Typography>
                                    </Button>

                                    <Menu
                                        open={!!open}
                                        anchorEl={open}
                                        onClose={handleClose}
                                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                        slotProps={{
                                            paper: {
                                                sx: {
                                                    [`& .${listClasses.root}`]: {
                                                        p: 0,
                                                    },
                                                },
                                            },
                                        }}
                                    >
                                        {sortOptions.map((option) => (
                                            <MenuItem
                                                key={option.value}
                                                selected={option.value === selectedOption}
                                                onClick={() => handleMenuItemClick(option.value)}
                                            >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </Menu>
                                </Stack>
                            </Stack>

                            <Grid container spacing={3}>
                                {specificProductData && specificProductData.map((product, index) => (
                                    <Grid key={index} xs={12} sm={6} md={3}>
                                        <ProductCard product={product} />
                                    </Grid>
                                ))}
                            </Grid>

                        </Container>
                    }
                </>
            }
        </>
    );
}

export default CustomerOrders