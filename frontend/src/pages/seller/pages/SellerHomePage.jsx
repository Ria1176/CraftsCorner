// import { Grid } from '@mui/material';
// import SalesCard from '../components/SalesCard';
// import SalesChart from '../components/SalesChart';
// //mod start
// const REACT_APP_BASE_URL = "http://localhost:5000";
// //mod finish

// const SellerHomePage = () => {
//   //mod start
//   const fetchCartData = async () => {
//     try {
//         const { currentUser } = useSelector(state => state.user);
//         // const response = await axios.get(`/api/orders/seller/${sellerId}`);
//         const response = await axios.get(`${REACT_APP_BASE_URL}/getAddedToCartProducts/${currentUser._id}`);
//         const cartProducts = response.data;
//         console.log("from saleschart cart products"+cartProducts);
//         // **Transform data for chart**
//         // const productNames = orderedProducts.map(product => product.productName);
//         // const quantitiesSold = orderedProducts.map(product => product.quantity);
//     } catch (error) {
//         console.error("Error fetching seller sales data:", error);
//     }
// };
//   //mod finish
//   return (
//     <Grid container spacing={3} sx={{ padding: "9px" }}>

//       <Grid item xs={12} sm={6} md={3}>
//         <SalesCard title="Weekly Sales" total={71} color='primary' icon={'ant-design:carry-out-filled'} />
//       </Grid>

//       <Grid item xs={12} sm={6} md={3}>
//         <SalesCard title="Added to Cart" total={cartProducts.length} color="success" icon={'ant-design:shopping-cart-outlined'} />
//       </Grid>

//       <Grid item xs={12} sm={6} md={3}>
//         <SalesCard title="Ongoing Orders" total={17} color="warning" icon={'material-symbols:data-exploration'} />
//       </Grid>

//       <Grid item xs={12} sm={6} md={3}>
//         <SalesCard title="Cancelled Orders" total={13} color="error" icon={'material-symbols:free-cancellation-rounded'} />
//       </Grid>

//       <Grid item xs={12} lg={6}>
//         <SalesChart type="line" />
//       </Grid>

//       <Grid item xs={12} lg={6}>
//         <SalesChart type="bar" />
//       </Grid>
//     </Grid>
//   );
// };

// export default SellerHomePage;










import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { Grid } from "@mui/material";
import SalesCard from '../components/SalesCard';
import SalesChart from '../components/SalesChart';
import DateOrdersChart from "../components/DateOrdersChart";
import StockChart from "../components/StockChart";

const REACT_APP_BASE_URL = "http://localhost:5000";
const SellerHomePage = () => {
  const { currentUser } = useSelector(state => state.user);
  const [cartCount, setCartCount] = useState(0); // State to store cart count
console.log("Current user seller:"+currentUser.data);
  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const response = await axios.get(`${REACT_APP_BASE_URL}/getAddedToCartProducts/${currentUser._id}`);
        const cartProducts = response.data;
        console.log("Cart products:", cartProducts);
        setCartCount(cartProducts.length); // Store cart count in state
      } catch (error) {
        console.error("Error fetching seller sales data:", error);
      }
    };

    fetchCartData();
  }, [currentUser._id]); // Fetch cart data when user ID changes

  return (
    <Grid container spacing={3} sx={{ padding: "9px" }}>
      <Grid item xs={12} sm={6} md={3}>
        <SalesCard title="Total Revenue" total={16000} color="primary" icon={'ant-design:carry-out-filled'} />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        {/* Pass cart count to SalesCard */}
        <SalesCard title="Added to Cart" total={cartCount} color="success" icon={'ant-design:shopping-cart-outlined'} />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <SalesCard title="AOV" total={3450} color="warning" icon={'material-symbols:data-exploration'} />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <SalesCard title="Average Rating" total={4.3} color="error" icon={'material-symbols:free-cancellation-rounded'} />
      </Grid>

      {/* <Grid item xs={12} lg={6}>
        <StockChart type="bar" />
      </Grid> */}

      <Grid item xs={12} lg={6}>
        <DateOrdersChart type="line" />
      </Grid>

      <Grid item xs={12} lg={6}>
        <SalesChart type="bar" />
      </Grid>
    </Grid>
  );
};

export default SellerHomePage;
