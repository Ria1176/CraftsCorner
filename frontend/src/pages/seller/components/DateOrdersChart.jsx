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
import axios from 'axios';
import { useSelector } from 'react-redux';

const REACT_APP_BASE_URL = "http://localhost:5000";  // Adjust if your backend URL is different

const DateOrdersChart = ({ type }) => {
    const { currentUser } = useSelector(state => state.user);  // Get logged-in seller
    const navigate = useNavigate();
    const [chartData, setChartData] = useState({ options: {}, series: [] });

    useEffect(() => {
        const fetchDateOrdersData = async () => {
            try {
                const response = await axios.get(`${REACT_APP_BASE_URL}/getOrdersCountByDateForSeller/${currentUser._id}`);
                const dateOrders = response.data;

                console.log("Date-wise orders data:", dateOrders);

                const dates = dateOrders.map(item => item.date);  // X-axis
                const ordersCount = dateOrders.map(item => item.ordersCount);  // Y-axis

                setChartData({
                    options: {
                        chart: { type: type },
                        xaxis: {
                            categories: dates,
                            title: { text: "Dates" }
                        },
                        yaxis: {
                            title: { text: "Orders Count" },
                            min: 0,
                            max: Math.ceil(Math.max(...ordersCount) / 2) * 2 || 2,
                            tickAmount: Math.max(Math.ceil(Math.max(...ordersCount) / 2), 2),
                            forceNiceScale: true,
                            labels: {
                                formatter: (value) => value.toFixed(0)
                            }
                        },
                        colors: ["#00C49F"]
                    },
                    series: [{ name: "Orders Count", data: ordersCount }]
                });

            } catch (error) {
                console.error("Error fetching date orders data:", error);
            }
        };

        fetchDateOrdersData();
    }, [currentUser._id, type]);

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
                        onClick={() => window.location.reload()}  // Refresh chart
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

export default DateOrdersChart;

// Same styled responsive chart wrapper
const ResponsiveChart = styled(Chart)`
    width: 550px;
    @media (max-width: 600px) {
        width: 350px;
    }
`;
