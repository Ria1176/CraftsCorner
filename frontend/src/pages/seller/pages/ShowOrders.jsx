import { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import AddedToCartSection from '../components/AddedToCartSection';
import PreparingSection from '../components/PreparingSection';
import OutForDelivery from '../components/OutForDelivery';
import ShowCustomerSection from '../components/Seller_ShowCustomers';

const ShowOrders = () => {

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Acknowledge" {...a11yProps(0)} />
          <Tab label="Preparing" {...a11yProps(1)} />
          <Tab label="Out For Delivery" {...a11yProps(2)} />
          <Tab label="Completed Orders" {...a11yProps(3)} />
          <Tab label="Cancelled Orders" {...a11yProps(4)} />
        </Tabs>
      </Box> */}
        {/* mod start */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Add To Cart" {...a11yProps(0)} />
          <Tab label="Preparing" {...a11yProps(1)} />
          {/* <Tab label="Out For Delivery" {...a11yProps(2)} /> */}
          {/* <Tab label="Completed Orders" {...a11yProps(2)} /> */}
          {/* <Tab label="Cancelled Orders" {...a11yProps(4)} /> */}
          {/* <Tab label="Acknowledge" {...a11yProps(5)} /> */}
        </Tabs>
      </Box>
      {/* mod finished */}

      {/* <CustomTabPanel value={value} index={0}>
      <ShowCustomerSection />
        <AddedToCartSection /> this was already commented (this line)
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <PreparingSection />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        0 Completed Orders
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        0 Cancelled Orders
      </CustomTabPanel> */}



{/* mod start */}

      <CustomTabPanel value={value} index={0}>
      {/* <ShowCustomerSection /> */}
        <AddedToCartSection />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <PreparingSection />
      </CustomTabPanel>
      {/* <CustomTabPanel value={value} index={2}>
        0 Completed Orders
      </CustomTabPanel> */}
      {/* <CustomTabPanel value={value} index={2}>
        <OutForDelivery />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        0 Completed Orders
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        0 Cancelled Orders
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        0 Acknowledge orders
      </CustomTabPanel> */}

{/* mod finish */}
    </Box>
  );
}

export default ShowOrders

const CustomTabPanel = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const a11yProps = (index) => {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}