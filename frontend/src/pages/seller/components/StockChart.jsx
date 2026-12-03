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
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const REACT_APP_BASE_URL = "http://localhost:5000";  // Update if your backend runs elsewhere

const StockChart = () => {
    const navigate = useNavigate();
    const { currentUser } = useSelector(state => state.user);  // currentUser._id = sellerId

    const [chartData, setChartData] = useState({
        options: {},
        series: []
    });

    useEffect(() => {
        const fetchStockData = async () => {
            try {
                const response = await axios.get(`${REACT_APP_BASE_URL}/fetchStock/${currentUser._id}`);
                const products = response.data;

                console.log('Fetched products:', products);  // Debug log

                const categories = products.map(product => product.name);  // Make sure backend returns 'name'
                const data = products.map(product => product.stock);

                const maxStock = Math.max(...data, 5); // Ensure a minimum max value of 5
                const roundedMax = Math.ceil(maxStock / 5) * 5; // Round up to the nearest multiple of 5
                const tickAmount = roundedMax / 5; // Set tickAmount to ensure steps of 5

                setChartData({
                    options: {
                        chart: { type: 'bar' },
                        xaxis: {
                            categories: categories,
                            title: { text: "Products" }
                        },
                        yaxis: {
                            title: { text: "Stock Quantity" },
                            min: 0,
                            max: roundedMax,  // Ensuring the max is a multiple of 5
                            tickAmount: tickAmount,  // Ensure steps of 5
                            forceNiceScale: true,
                            labels: {
                                formatter: (value) => value.toFixed(0)
                            }
                        },
                        colors: ["#00C49F"]
                    },
                    series: [{
                        name: "Stock",
                        data: data
                    }]
                });
            } catch (error) {
                console.error("Error fetching stock data:", error);
            }
        };

        if (currentUser?._id) {
            fetchStockData();
        }
    }, [currentUser?._id]);

    return (
        <Card sx={{ backgroundImage: "linear-gradient(320deg, rgb(58 163 171 / 32%) 0%, rgb(8 23 198 / 32%) 100%)" }}>
            <CardHeader
                title="Product Stock Overview"
                action={(
                    <Button
                        color="inherit"
                        size="small"
                        startIcon={(
                            <SvgIcon fontSize="small">
                                <RefreshIcon />
                            </SvgIcon>
                        )}
                        onClick={() => window.location.reload()}
                    >
                        Refresh
                    </Button>
                )}
            />
            <CardContent sx={{ display: "flex", justifyContent: 'center', alignItems: "center", height: 310 }}>
                {chartData.series.length > 0 ? (
                    <ResponsiveChart
                        options={chartData.options}
                        series={chartData.series}
                        type="bar"
                    />
                ) : (
                    <p>No data available</p>
                )}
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
                    onClick={() => navigate('/Seller/products')}
                >
                    Details
                </Button>
            </CardActions>
        </Card>
    );
};

export default StockChart;


const ResponsiveChart = styled(Chart)`
    width: 550px;
    @media (max-width: 600px) {
        width: 350px;
    }
`;
