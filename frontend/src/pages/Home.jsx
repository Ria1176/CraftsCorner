import React, { useEffect, useState } from 'react';
import { Box, Container, styled } from '@mui/material';
import Slide from './Slide';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../redux/userHandle';
import ProductsMenu from './customer/components/ProductsMenu';
import { NewtonsCradle } from '@uiball/loaders';
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import homeImage1 from './home.png';
import homeImage2 from './home2.png';
import dolls from './dolls.jpg';
import rk from './rk.jpg';
import rk2 from './rk2.jpg';
import { setRecommendedProducts } from '../redux/userSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { productData, responseProducts, error } = useSelector((state) => state.user);
  const [showNetworkError, setShowNetworkError] = useState(false);

  const specificProductData = useSelector(state => state.user.specificProductData);

  const { recommendedProducts } = useSelector(state => state.user);
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timeoutId = setTimeout(() => {
        setShowNetworkError(true);
      }, 40000);
      return () => clearTimeout(timeoutId);
    }
  }, [error]);


  //mod start
  useEffect(() => {
    if (specificProductData.length > 0) {
        // Extract unique categories from ordered products
        const orderedCategories = [...new Set(specificProductData.map(p => p.category))];

        // Fetch recommended products based on these categories
        fetch(`/api/products/getRecommended`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
              categories: orderedCategories, 
              excludeProducts: specificProductData.map(p => p._id) 
          })
      })
      .then(response => response.json())
      .then(data => {
          dispatch(setRecommendedProducts(data));  // Store in Redux
      })
      .catch(error => console.error("Error fetching recommended products:", error));
  }
}, [specificProductData, dispatch]); // Runs when specificProductData changes
  //mod end
  return (
    <div id="top">
      <HomeCarousel />

      <Container sx={{
        display: 'none',
        '@media (max-width: 600px)': {
          display: 'flex',
        },
      }}>
        <ProductsMenu dropName="Categories" />
        <ProductsMenu dropName="Products" />
      </Container>

      {showNetworkError ? (
        <StyledContainer>
          <h1>Sorry, network error.</h1>
        </StyledContainer>
      ) : error ? (
        <StyledContainer>
          <h1>Please Wait A Second</h1>
          <NewtonsCradle size={70} speed={1.4} color="black" />
        </StyledContainer>
      ) : (
        <>
          {responseProducts ? (
            <>
              <StyledContainer>No products found right now</StyledContainer>
              <StyledContainer>
                Become a seller to add products
                <Link to={"/Sellerregister"}>
                  Join
                </Link>
              </StyledContainer>
            </>
          ) : (
            <>
              <Slide products={productData} title="Top Selection" />
              <Slide 
    products={productData
      .filter(p => p.price.discountPercent > 20) // Show only products with >20% discount
      .sort((a, b) => b.discount - a.discount) // Sort by highest discount
    } 
    title="Deals of the Day" 
  />
              <Slide products={productData} title="Suggested Items" />
              <Slide 
    products={productData
      .filter(p => p.price.discountPercent > 10) // Show products with >10% discount
      .sort((a, b) => b.discount - a.discount)
    } 
    title="Discounts for You" 
  />
             <Slide products={productData} title="Recommended Items" />

            </>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

// ✅ FIXED HomeCarousel Component (Images No Longer Cut!)
const HomeCarousel = () => {
  const images = [homeImage1, homeImage2,dolls];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,  
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  return (
    <div style={{ 
      backgroundColor: "#D3D3D3", 
      width: '100%', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      overflow: 'hidden' 
    }}>
      <Slider {...settings} style={{ width: '100%' }}>
        {images.map((img, index) => (
          <div key={index} style={{ 
            width: '100%', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center' 
          }}>
            <img 
              src={img} 
              alt={`Home ${index + 1}`}
              style={{
                // maxWidth: '100%', 
                // maxHeight: '600px', // ✅ Ensures images don't exceed carousel height
                // objectFit: 'cover'
                width: '100vw',
                height: '600px',
                objectFit: 'fill',
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

// ✅ Custom Next Arrow
const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div 
      className={className} 
      style={{ 
        ...style, 
        display: "block", 
        background: "rgba(0,0,0,0.5)",
        borderRadius: "50%",
        // width: "50%",
        // height: "50%",
        right: "10px",
        zIndex: 1000
      }} 
      onClick={onClick} 
    />
  );
};

// ✅ Custom Prev Arrow
const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div 
      className={className} 
      style={{ 
        ...style, 
        display: "block", 
        background: "rgba(0,0,0,0.5)",
        borderRadius: "50%",
        // width: "50%",
        // height: "50%",
        left: "10px",
        zIndex: 1000
      }} 
      onClick={onClick} 
    />
  );
};

// Styled Components
const StyledContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  justify-content: center;
  align-items: center;
`;
