// import {
//     Button,
//     Card,
//     CardActions,
//     CardContent,
//     CardHeader,
//     Divider,
//     SvgIcon
// } from '@mui/material';
// import RefreshIcon from '@mui/icons-material/Refresh';
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// import Chart from 'react-apexcharts';
// import { ChartDatabyYear } from '../../../utils/chartData';
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';

// const SalesChart = ({ type }) => {

//     const navigate = useNavigate();

//     return (
//         <Card sx={{ backgroundImage: "linear-gradient(320deg, rgb(58 163 171 / 32%) 0%, rgb(8 23 198 / 32%) 100%)" }}>
//             <CardHeader
//                 action={(
//                     <Button
//                         color="inherit"
//                         size="small"
//                         startIcon={(
//                             <SvgIcon fontSize="small">
//                                 <RefreshIcon />
//                             </SvgIcon>
//                         )}
//                     >
//                         Refresh
//                     </Button>
//                 )}
//             />
//             <CardContent sx={{ display: "flex", justifyContent: 'center', alignItems: "center", height: 310 }}>
//                 <ResponsiveChart
//                     options={ChartDatabyYear.options}
//                     series={ChartDatabyYear.series}
//                     type={type}
//                 />
//             </CardContent>

//             <Divider />

//             <CardActions sx={{ justifyContent: 'flex-end' }}>
//                 <Button
//                     color="inherit"
//                     endIcon={(
//                         <SvgIcon fontSize="small">
//                             <ArrowForwardIcon />
//                         </SvgIcon>
//                     )}
//                     size="small"
//                     onClick={() => navigate("/Seller/orders")}
//                 >
//                     Details
//                 </Button>
//             </CardActions>
//         </Card>
//     );
// };

// export default SalesChart;

// const ResponsiveChart = styled(Chart)`
//     width: 550px;

//     @media (max-width: 600px) {
//         width: 350px;
//     }
// `;

import { useEffect, useState } from 'react';
import {
    Button,
    Card,
    CardActions,
    CardContent,
    CardHeader,
    Divider,
    SvgIcon
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Chart from 'react-apexcharts';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';  // Import axios for API requests
import { useDispatch, useSelector } from 'react-redux';
const REACT_APP_BASE_URL = "http://localhost:5000";

const SalesChart = ({ type, sellerId }) => {
    const { currentUser } = useSelector(state => state.user);
    const navigate = useNavigate();
    const [chartData, setChartData] = useState({ options: {}, series: [] });

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                // const response = await axios.get(`/api/orders/seller/${sellerId}`);
                const response = await axios.get(`${REACT_APP_BASE_URL}/getOrderedProductsBySeller/${currentUser._id}`);
                const orderedProducts = response.data;
                console.log("from saleschart ordered products"+orderedProducts);
                // **Transform data for chart**
                const productNames = orderedProducts.map(product => product.productName);
                const quantitiesSold = orderedProducts.map(product => product.quantity);

                setChartData({
                    options: {
                        chart: {
                            type: type,
                        },
                        xaxis: {
                            categories: productNames, // X-axis: Product Names
                            title: { text: "Products" }
                        },
                        yaxis: {
                            title: { text: "Quantity Sold" },
                            // mod start
                            min: 0,  // Always start at 0
                            max: Math.ceil(Math.max(...quantitiesSold) / 2) * 2 || 2,  // Ensure max is a multiple of 2
                            tickAmount: Math.max(Math.ceil(Math.max(...quantitiesSold) / 2), 2), // Ensure gap of 2
                            forceNiceScale: true,  // Keeps the scale clean
                            labels: {
                                formatter: (value) => value.toFixed(0) // Whole numbers only
                                }
                            //mod finish
                        },
                        colors: ["#008FFB"]
                    },
                    series: [{ name: "Quantity Sold", data: quantitiesSold }] // Y-axis: Quantity Sold
                });
            } catch (error) {
                console.error("Error fetching seller sales data:", error);
            }
        };

        fetchSalesData();
    }, [sellerId, type]);

    return (
        <Card sx={{ backgroundImage: "linear-gradient(320deg, rgb(58 163 171 / 32%) 0%, rgb(8 23 198 / 32%) 100%)" }}>
            <CardHeader
                action={(
                    <Button
                        color="inherit"
                        size="small"
                        startIcon={(
                            <SvgIcon fontSize="small">
                                <RefreshIcon />
                            </SvgIcon>
                        )}
                        onClick={() => window.location.reload()} // Refresh chart
                    >
                        Refresh
                    </Button>
                )}
            />
            <CardContent sx={{ display: "flex", justifyContent: 'center', alignItems: "center", height: 310 }}>
                <ResponsiveChart
                    options={chartData.options}
                    series={chartData.series}
                    type={type}
                />
            </CardContent>

            <Divider />

            <CardActions sx={{ justifyContent: 'flex-end' }}>
                <Button
                    color="inherit"
                    endIcon={(
                        <SvgIcon fontSize="small">
                            <ArrowForwardIcon />
                        </SvgIcon>
                    )}
                    size="small"
                    onClick={() => navigate("/Seller/orders")}
                >
                    Details
                </Button>
            </CardActions>
        </Card>
    );
};

export default SalesChart;

const ResponsiveChart = styled(Chart)`
    width: 550px;
    @media (max-width: 600px) {
        width: 350px;
    }
`;
