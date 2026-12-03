import { useDispatch, useSelector } from "react-redux";
import { getSpecificProducts } from "../../../redux/userHandle";
import { getSpecificCustomers } from "../../../redux/userHandle";
import { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { BlueButton, GreenButton } from "../../../utils/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import { useNavigate } from "react-router-dom";
import { ShowOrders } from "../pages/ShowOrders";

const ShowCustomerSection = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch();

    const { currentUser, specificCustomerData, responseSpecificCustomers } = useSelector(state => state.user);
    const custID = "679dcf950b6d840817402b18";
    useEffect(() => {
        //dispatch(getSpecificCustomers(currentUser._id, "getOrderedProductsByCustomer"));
        dispatch(getSpecificCustomers(custID, "getOrderedProductsByCustomer"));
    }, //[dispatch, currentUser._id])
    [dispatch, custID])

    const customerColumns=[
        {id:'cname', label:"Customer Name", minWidth:170},
        {id:'cqty', label:"Quantity", minWidth:100},
        {id:'caddress', label:"Address", minWidth:100},
        {id:'ccity', label:"City", minWidth:100},
        {id:'cstate', label:"State", minWidth:100},
        {id:'ccountry', label:"Country", minWidth:100},
        {id:'cphoneno', label:"PhoneNo", minWidth:100},
        {id:'cpincode', label:"Pincode", minWidth:170},
        {id:'cemail', label:"Email", minWidth:100},
    ]

    const customerRows = Array.isArray(specificCustomerData) && specificCustomerData.length > 0
        ? specificCustomerData.map((customer) => ({
            cname: customer.productName,
            cqty: customer.quantity,
            caddress: customer.category,
            ccity: customer.subcategory,
            cstate: customer.productName,
            ccountry: customer.ccountry,
            cphoneno: customer.cphoneno,
            cpincode: customer.cpincode,
            cemail: customer.cemail,
            id: customer.name,
            customerID: customer._id,

        }))
        : [];


    const CustomersButtonHaver = ({ row }) => {
        return (
            <>
                <BlueButton
                    onClick={() => {
                        navigate("/Seller/orders/product/" + row.productID)
                    }}
                >
                    View Product
                </BlueButton >
                <GreenButton
                    onClick={() => {
                        navigate("/Seller/orders/customer/" + row.customerID)
                        console.log("show")
                    }}
                >
                    Show Customers
                </GreenButton >
            </>
        );
    };

    return (
        <>
            {
                <>
                    <Typography variant="h5" gutterBottom>
                        Customers List:
                    </Typography>

                    <TableTemplate buttonHaver={CustomersButtonHaver} columns={customerColumns} rows={customerRows} />
                </>
            }
        </>
    )
}

export default ShowCustomerSection