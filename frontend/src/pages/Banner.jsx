import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const images = [
  {
    src: 'https://m.media-amazon.com/images/I/91yFBEVUnTL._SX679_.jpg',
    title: 'Handmade Pottery',
    desc: 'Beautifully crafted pottery items for your home.',
  },
  {
    src: 'https://m.media-amazon.com/images/I/61K82n5tf3L._SX679_.jpg',
    title: 'Artisan Jewelry',
    desc: 'Unique and elegant jewelry pieces.',
  },
  // Add more images as needed
];

const Banner = () => {
  return (
    <div className="relative w-full mx-auto mt-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="rounded-2xl shadow-xl border-4 border-yellow-500 h-[300px] md:h-[350px] overflow-hidden"
      >
        {images.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col md:flex-row items-center bg-[#f8f0e3] rounded-2xl p-4 shadow-lg h-full">

              {/* Image Section */}
              <div className="md:w-1/2 flex justify-center h-full">
                <img
                  src={item.src}
                  alt={item.title}
                  // className="h-[200px] md:h-[250px] object-fit rounded-lg"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>

              {/* Text Section
              <div className="md:w-1/2 p-4">
                <h2 className="text-xl md:text-2xl font-bold text-[#7b3f00]">{item.title}</h2>
                <p className="text-sm md:text-base text-gray-700 mt-2">{item.desc}</p>
                <button className="mt-3 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-4 rounded-lg">
                  Shop Now
                </button>
              </div> */}

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};


export default Banner;



































// // import { styled } from '@mui/material';
// // import Carousel from 'react-multi-carousel';
// // import 'react-multi-carousel/lib/styles.css';
// // import { bannerData } from '../utils/products';

// // const Banner = () => {
// //     return (
// //         <Carousel
// //             swipeable={false}
// //             draggable={false}
// //             responsive={responsive}
// //             infinite={true}
// //             autoPlay={true}
// //             autoPlaySpeed={4000}
// //             keyBoardControl={true}
// //             showDots={true}
// //             slidesToSlide={1}
// //             customTransition="all .5"
// //             containerClass="carousel-container"
// //             dotListClass="custom-dot-list-style"
// //             itemClass="carousel-item-padding-40-px"
// //         >
// //             {bannerData.map((image) => (
// //                 <Image src={image.url} alt={image.alt} key={image._id} />
// //             ))}
// //         </Carousel>
// //     );
// // };

// // export default Banner;


// // const responsive = {
// //     desktop: {
// //         breakpoint: { max: 3000, min: 1024 },
// //         items: 1,
// //     },
// //     tablet: {
// //         breakpoint: { max: 1024, min: 464 },
// //         items: 1,
// //     },
// //     mobile: {
// //         breakpoint: { max: 464, min: 0 },
// //         items: 1,
// //     },
// // };

// // const Image = styled('img')(({ theme }) => ({
// //     width: '100%',
// //     height: 230,
// //     [theme.breakpoints.down('sm')]: {
// //         objectFit: 'cover',
// //         height: 180,
// //     },
// // }));
// // // const Image = styled('img')(({ theme }) => ({
// // //     width: 'auto',
// // //     maxWidth: '80%',
// // //     height: 230,
// // //     margin: '0 auto',
// // //     display: 'block',
// // //     objectFit: 'contain',
// // //     backgroundColor: '#f5f5f5', // Add a light gray background
// // //     [theme.breakpoints.down('sm')]: {
// // //         height: 180,
// // //     },
// // // }));


// import { styled, Box, Typography } from '@mui/material';
// import Carousel from 'react-multi-carousel';
// import 'react-multi-carousel/lib/styles.css';
// import { bannerData } from '../utils/products';

// const Banner = () => {
//     return (
//         <Carousel
//             swipeable={false}
//             draggable={false}
//             responsive={responsive}
//             infinite={true}
//             autoPlay={true}
//             autoPlaySpeed={4000}
//             keyBoardControl={true}
//             showDots={true}
//             slidesToSlide={1}
//             customTransition="all .5"
//             containerClass="carousel-container"
//             dotListClass="custom-dot-list-style"
//             itemClass="carousel-item-padding-40-px"
//         >
//             {bannerData.map((item) => (
//                 <BannerContainer key={item._id}>
//                     <Image src={item.url} alt={item.alt} />
//                     {item.caption && (
//                         <Caption>
//                             <Typography variant="h6">{item.caption}</Typography>
//                         </Caption>
//                     )}
//                 </BannerContainer>
//             ))}
//         </Carousel>
//     );
// };

// export default Banner;

// const responsive = {
//     desktop: {
//         breakpoint: { max: 3000, min: 1024 },
//         items: 1,
//     },
//     tablet: {
//         breakpoint: { max: 1024, min: 464 },
//         items: 1,
//     },
//     mobile: {
//         breakpoint: { max: 464, min: 0 },
//         items: 1,
//     },
// };

// // Styled container for each banner item
// const BannerContainer = styled(Box)(({ theme }) => ({
//     position: 'relative',
//     width: '100%',
//     height: 600,
//     [theme.breakpoints.down('md')]: {
//         height: 200,
//     },
//     [theme.breakpoints.down('sm')]: {
//         height: 150,
//     },
// }));

// // Styled image
// const Image = styled('img')({
//     width: '100%',
//     height: '100%',
//     objectFit: 'cover',
// });

// // Styled caption container
// const Caption = styled(Box)(({ theme }) => ({
//     position: 'absolute',
//     bottom: 10,
//     left: 20,
//     backgroundColor: 'rgba(0, 0, 0, 0.6)',
//     color: '#fff',
//     padding: '8px 16px',
//     borderRadius: '8px',
//     [theme.breakpoints.down('sm')]: {
//         fontSize: '12px',
//         padding: '6px 12px',
//     },
// }));







// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const images = [
//   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSdvAFSkKUi2c1bkHZqlGukPp6VHZcgLEhdQ&s",
//   "https://theindiacrafthouse.com/cdn/shop/products/DHSKRVSL_8729b004-7cfc-4628-b41c-d4cba0b711d7_400x400.jpg?v=1734522007",
//   "https://img.indiahandmade.com/catalog/product/cache/4936290bf7682d5a4187df0f27af598f/i/m/img20231213142216_3.jpg",
//   "https://theindiacrafthouse.com/cdn/shop/products/HandcraftedLudoBoardGame-NKNHGL_400x400.jpg?v=1584568517",
// ];

// const Banner = () => {
//   return (
//     <div className="relative w-full max-w-5xl mx-auto mt-6">
//       <Swiper
//         modules={[Navigation, Pagination, Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         navigation={true}
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 3000, disableOnInteraction: false }}
//         className="rounded-2xl shadow-lg border-4 border-yellow-500"
//       >
//         {images.map((src, index) => (
//           <SwiperSlide key={index}>
//             <div className="relative w-full h-96">
//               <img
//                 src={src}
//                 alt={`Craft ${index + 1}`}
//                 className="w-full h-full object-cover rounded-2xl"
//               />
//               <div className="absolute bottom-0 bg-gradient-to-t from-black to-transparent text-white p-4 w-full text-center text-lg font-semibold">
//                 Handcrafted with Love ❤️
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default Banner;



// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// // https://m.media-amazon.com/images/I/61K82n5tf3L._SX679_.jpg
// const images = [
//   { src: "https://m.media-amazon.com/images/I/91yFBEVUnTL._SX679_.jpg", title: "1 Exquisite Handicrafts", desc: "Intricately designed to reflect India's rich heritage." },
//   { src: "https://m.media-amazon.com/images/I/91AF1b1HKDL._SX679_.jpg", title: "2 Authentic Handmade Decor", desc: "Elevate your home with timeless Indian craftsmanship." },
//   { src: "https://www.tribesindia.com/wp-content/uploads/2021/12/1TGADCTRJ04021-1.jpg", title: "3 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://m.media-amazon.com/images/I/51rFt23Uc7L._AC_UF480,480_SR480,480_.jpg", title: "4 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://m.media-amazon.com/images/I/91SUWcO+VML._SX679_.jpg", title: "5 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://m.media-amazon.com/images/I/41NXs7XxZnL._AC_.jpg", title: "Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://images-eu.ssl-images-amazon.com/images/I/61XMQjTHtSL._AC_UL165_SR165,165_.jpg", title: "6 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/2493d52c-7638-4609-af70-58c909a6d742._CR0,74,1920,1006_SX810_QL70_.jpg", title: "7 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://www.tribesindia.com/wp-content/uploads/2021/12/1TGADCTRJ04021-1.jpg", title: "8 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },

//   // { src: "https://thebombaystore.com/cdn/shop/files/Home_Images_-_Pitara_900x.jpg?v=1728991038", title: "9 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   // { src: "https://cdn.shopify.com/s/files/1/0555/6256/7874/files/TBS21643-02_220x.jpg?v=1739942168", title: "10 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://thebombaystore.com/cdn/shop/files/01_bfad3a5d-bffa-40b8-ab4d-e85346376cdb_720x.jpg?v=1739941553", title: "11 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://thebombaystore.com/cdn/shop/files/zari-brocade-cushion-cover-set-of-2_720x.jpg?v=1739941394", title: "12 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://thebombaystore.com/cdn/shop/files/TBS2286-01_720x.jpg?v=1739941917", title: "13 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://thebombaystore.com/cdn/shop/files/TBS37554-01_720x.jpg?v=1739940866", title: "14 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://thebombaystore.com/cdn/shop/files/TBS42905_1_720x.jpg?v=1739940519", title: "15 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://www.thengacoco.com/cdn/shop/files/92_bc6bf505-2754-4400-b362-37f26f8afdd7_720x.jpg?v=1738301866", title: "16 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://pineconeindia.in/cdn/shop/products/96BD0B5F-FDD0-4C72-8B99-A2DD51852900_720x.jpg?v=1640098263", title: "17 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." },
//   { src: "https://m.media-amazon.com/images/I/61K82n5tf3L._SX679_.jpg", title: "18 Elegant Traditional Art", desc: "Each piece tells a story of culture and artistry." }
// ];

// const Banner = () => {
//   return (
//     <div className="relative w-1/2 mx-auto mt-6">
//       <Swiper
//         modules={[Navigation, Pagination, Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         navigation={true}
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 4000, disableOnInteraction: false }}
//         className="rounded-2xl shadow-xl border-4 border-yellow-500"
//       >
//         {images.map((item, index) => (
//           <SwiperSlide key={index}>
//   <div className="flex flex-col md:flex-row items-center bg-[#f8f0e3] rounded-2xl p-6 shadow-lg">
    
    {/* Image Section */}
    // <div className="md:w-1/2 p-4 flex justify-center">
    //   <img
    //     src={item.src}
    //     alt={item.title}
    //     className="h-96 object-cover rounded-xl border-4 border-yellow-500"
    //   />
    // </div>

    {/* Text Section */}
//     <div className="md:w-1/2 text-left p-6">
//       <h2 className="text-3xl font-bold text-[#7b3f00]">{item.title}</h2>
//       <p className="text-lg text-gray-700 mt-4">{item.desc}</p>
//       <button className="mt-6 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-6 rounded-lg shadow-md">
//         Shop Now
//       </button>
//     </div>
//   </div>
// </SwiperSlide>

//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default Banner;

//Swiper slide previous one monday before mod


// const Banner = () => {
//   return (
//     <div className="relative w-full max-w-6xl mx-auto mt-6">
//       <Swiper
//         modules={[Navigation, Pagination, Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         navigation={true}
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 4000, disableOnInteraction: false }}
//         className="rounded-2xl shadow-xl border-4 border-yellow-500"
//       >
//         {images.map((item, index) => (
//           <SwiperSlide key={index}>
//             <div className="flex flex-col md:flex-row items-center justify-center bg-[#f8f0e3] rounded-2xl p-6 shadow-lg min-h-[400px]">
              
//               {/* Image Section */}
//               <div className="md:w-1/2 w-full p-4 flex justify-center">
//                 <img
//                   src={item.src}
//                   alt={item.title}
//                   className="w-full max-w-md h-96 object-contain rounded-xl border-4 border-yellow-500"
//                 />
//               </div>

//               {/* Text Section */}
//               <div className="md:w-1/2 w-full flex flex-col justify-center items-center md:items-start text-center md:text-left p-6">
//                 <h2 className="text-3xl font-bold text-[#7b3f00]">{item.title}</h2>
//                 <p className="text-lg text-gray-700 mt-4">{item.desc}</p>
//                 <button className="mt-6 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-6 rounded-lg shadow-md">
//                   Shop Now
//                 </button>
//               </div>

//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default Banner;






// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const images = [
//   {
//     src: "https://m.media-amazon.com/images/I/91yFBEVUnTL._SX679_.jpg",
//     title: "Handmade Art",
//     desc: "Discover unique handmade crafts made with love.",
//   },
//   {
//     src: "https://m.media-amazon.com/images/I/91AF1b1HKDL._SX679_.jpg",
//     title: "Crafted with Care",
//     desc: "Each piece tells a story of creativity and passion.",
//   },
// ];

// const Banner = () => {
//   return (
//     <div className="relative w-full max-w-6xl mx-auto mt-6 flex flex-col md:flex-row items-start gap-4">
//       {/* Carousel Section */}
//       <div className="md:w-3/4 w-full max-w-[75%] md:flex-[3]">
//         <Swiper
//           modules={[Navigation, Pagination, Autoplay]}
//           spaceBetween={20}
//           slidesPerView={1}
//           loop={true}
//           navigation={true}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 4000, disableOnInteraction: false }}
//           className="rounded-2xl shadow-xl border-4 border-yellow-500"
//         >
//           {images.map((item, index) => (
//             <SwiperSlide key={index}>
//               <div className="relative rounded-2xl shadow-lg min-h-[400px]">
//                 {/* Image Section */}
//                 <img
//                   src={item.src}
//                   alt={item.title}
//                   className="w-full h-96 object-cover rounded-xl border-4 border-yellow-500"
//                 />

//                 {/* Text Overlay at the Bottom */}
//                 <div className="absolute bottom-0 left-0 w-full bg-[#f8f0e3] bg-opacity-90 p-4 text-center rounded-b-2xl">
//                   <h2 className="text-2xl font-bold text-[#7b3f00]">{item.title}</h2>
//                   <p className="text-md text-gray-700 mt-2">{item.desc}</p>
//                   <button className="mt-3 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-4 rounded-lg shadow-md">
//                     Shop Now
//                   </button>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>

//       {/* Aside Section for Static Content */}
//       <aside className="hidden md:block md:w-1/4 max-w-[25%] md:flex-[1] bg-[#f8f0e3] p-6 rounded-2xl shadow-lg">
//         <h3 className="text-xl font-bold text-[#7b3f00]">Exclusive Handicrafts</h3>
//         <p className="text-md text-gray-700 mt-2">
//           Discover unique handmade products crafted with love and tradition.
//         </p>
//         <img src="some-decorative-image.jpg" alt="Decoration" className="w-full mt-4 rounded-lg shadow-md" />
//       </aside>
//     </div>
//   );
// };

// export default Banner;










// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const images = [
//   { src: "https://m.media-amazon.com/images/I/91yFBEVUnTL._SX679_.jpg", title: "Handmade Vase", desc: "Beautiful ceramic vase crafted with love." },
//   { src: "https://m.media-amazon.com/images/I/91AF1b1HKDL._SX679_.jpg", title: "Wooden Sculpture", desc: "Hand-carved wooden sculpture for home decor." },
//   { src: "https://m.media-amazon.com/images/I/91AF1b1HKDL._SX679_.jpg", title: "Artisan Pottery", desc: "Unique pottery made by skilled artisans." }
// ];

// const Banner = () => {
//   return (
//     <div className="flex items-center justify-center w-1/2 max-w-6xl mx-auto mt-6">
//       {/* Carousel Section (50% Width) */}
//       <div className="w-1/2 p-4">
//         <Swiper
//           modules={[Navigation, Pagination, Autoplay]}
//           spaceBetween={20}
//           slidesPerView={1}
//           loop={true}
//           navigation={true}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 4000, disableOnInteraction: false }}
//           className="rounded-2xl shadow-xl border-4 border-yellow-500"
//         >
//           {images.map((item, index) => (
//             <SwiperSlide key={index}>
//               <div className="bg-[#f8f0e3] rounded-2xl p-6 shadow-lg">
//                 <img
//                   src={item.src}
//                   alt={item.title}
//                   className="w-full h-80 object-cover rounded-xl border-4 border-yellow-500"
//                 />
//                 <div className="text-center mt-4">
//                   <h2 className="text-2xl font-bold text-[#7b3f00]">{item.title}</h2>
//                   <p className="text-lg text-gray-700 mt-2">{item.desc}</p>
//                   <button className="mt-4 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-4 rounded-lg shadow-md">
//                     Shop Now
//                   </button>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>

//       {/* Static Right-Side Section (50% Width) */}
//       <aside className="w-1/2 p-4 flex flex-col justify-center items-center bg-[#fffaeb] shadow-lg rounded-2xl border-l-4 border-yellow-500">
//         <h2 className="text-3xl font-bold text-[#7b3f00]">Discover Handmade Art</h2>
//         <p className="text-lg text-gray-700 mt-4 px-6 text-center">
//           Explore a wide collection of unique handmade crafts from talented artisans.
//         </p>
//         <button className="mt-6 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-6 rounded-lg shadow-md">
//           Browse Collection
//         </button>
//       </aside>
//     </div>
//   );
// };

// export default Banner;





// const Banner = () => {
//   return (
//     <div className="relative w-full mx-auto mt-6">
//       <Swiper
//         modules={[Navigation, Pagination, Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         navigation={true}
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 4000, disableOnInteraction: false }}
//         className="rounded-2xl shadow-xl border-4 border-yellow-500 h-[300px] md:h-[350px] overflow-hidden"
//       >
//         {images.map((item, index) => (
//           <SwiperSlide key={index}>
//             <div className="flex flex-col md:flex-row items-center bg-[#f8f0e3] rounded-2xl p-4 shadow-lg h-full">

//               {/* Image Section */}
//               <div className="md:w-1/2 flex justify-center h-full">
//                 <img
//                   src={item.src}
//                   alt={item.title}
//                   className="h-[200px] md:h-[250px] object-contain rounded-lg"
//                 />
//               </div>

//               {/* Text Section */}
//               <div className="md:w-1/2 p-4">
//                 <h2 className="text-xl md:text-2xl font-bold text-[#7b3f00]">{item.title}</h2>
//                 <p className="text-sm md:text-base text-gray-700 mt-2">{item.desc}</p>
//                 <button className="mt-3 bg-[#c47f00] hover:bg-[#a36c00] text-white font-semibold py-2 px-4 rounded-lg">
//                   Shop Now
//                 </button>
//               </div>

//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };


// export default Banner;

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

