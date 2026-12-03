import { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, TextField } from '@mui/material';
import Popup from '../../../components/Popup';
import { BlueButton } from '../../../utils/buttonStyles';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userHandle';
import altImage from "../../../assets/altimg.png";
import styled from 'styled-components';

const AddProduct = () => {

  const dispatch = useDispatch();

  const { currentUser, status, response, error } = useSelector(state => state.user);

  const [productName, setProductName] = useState("");
  const [mrp, setMrp] = useState("");
  const [cost, setCost] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [productImage, setProductImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [tagline, setTagline] = useState("");
  const [states, setStates] = useState("");
  const [stock, setStock] = useState("");
  const [art, setArt] = useState("");
  const [sellerName, setSellerName] = useState("");
  // const [rating, setRating] = useState("");
  // const [reviewer, setReviewer] = useState("");
  // const [comment, setComment] = useState("");
  const [date, setDate] = useState("");
  const [quantity, setQuantity] = useState("");
  

  const seller = currentUser._id

  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const fields = {
    productName,
    price: {
      mrp: mrp,
      cost: cost,
      discountPercent: discountPercent,
    },
    subcategory,
    productImage,
    category,
    description,
    tagline,
    sellerName,
    art,
    states,
    quantity,
    stock,
    seller
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setDate(new Date());
    setLoader(true);
    console.log(fields);
    console.log("Inside AddProducts and calling addStuff now");
    dispatch(addStuff("ProductCreate", fields));
    console.log("Inside AddProducts and call addStuff done now");

  };

  useEffect(() => {
    if (status === "added") {
      setLoader(false);
      setShowPopup(true);
      setMessage("Done Successfully");
    } else if (status === 'failed') {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === 'error') {
      setLoader(false);
      setMessage("Network Error");
      setShowPopup(true);
    }
  }, [status, response, error]);

  return (
    <>
      <Box
        sx={{
          flex: '1 1 auto',
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <Box
          sx={{
            maxWidth: 550,
            px: 3,
            py: '30px',
            width: '100%'
          }}
        >
          <div>
            <Stack spacing={1} sx={{ mb: 3 }}>
              {
                productImage
                  ? <ProductImage src={productImage} alt="" />
                  : <ProductImage src={altImage} alt="" />
              }
            </Stack>
            <form onSubmit={submitHandler}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Product Image URL"
                  value={productImage}
                  onChange={(event) => setProductImage(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Seller Name"
                  value={sellerName}
                  onChange={(event) => setSellerName(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Product Name"
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  multiline
                  label="Description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="MRP"
                  value={mrp}
                  onChange={(event) => setMrp(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Cost"
                  value={cost}
                  onChange={(event) => setCost(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Discount Percent"
                  value={discountPercent}
                  onChange={(event) => setDiscountPercent(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Subcategory"
                  value={subcategory}
                  onChange={(event) => setSubcategory(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                  fullWidth
                  label="Tagline"
                  value={tagline}
                  onChange={(event) => setTagline(event.target.value)}
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <TextField
                fullWidth
                label="State"
                value={states}
                margin="normal"
                name="state"
                required
                onChange={(e) => setStates(e.target.value)}
                variant="outlined"
                />
                <TextField
                fullWidth
                label="Art"
                value={art}
                margin="normal"
                name="art"
                required
                onChange={(e) => setArt(e.target.value)}
                variant="outlined"
                />

                {/* <TextField
                fullWidth
                label="Comment"
                value={comment}
                margin="normal"
                name="comment"
                onChange={(e) => setComment(e.target.value)}
                variant="outlined"
                /> */}

                {/* <TextField
                fullWidth
                label="Reviewer"
                value={reviewer}
                margin="normal"
                name="reviewer"
                onChange={(e) => setReviewer(e.target.value)}
                variant="outlined"
                /> */}

                {/* <TextField
                fullWidth
                label="Rating"
                value={rating}
                margin="normal"
                name="rating"
                onChange={(e) => setRating(e.target.value)}
                variant="outlined"
                /> */}

                <TextField
                fullWidth
                label="Stock"
                value={stock}
                margin="normal"
                name="stock"
                type="number"
                required
                onChange={(e) => setStock(e.target.value)}
                variant="outlined"
                />
              </Stack>
              <BlueButton
                fullWidth
                size="large"
                sx={{ mt: 3 }}
                variant="contained"
                type="submit"
                disabled={loader}
              >
                {loader ? <CircularProgress size={24} color="inherit" /> : "Add"}
              </BlueButton>
            </form>
          </div>
        </Box>
      </Box>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </>
  );
};

export default AddProduct;

const ProductImage = styled.img`
  width: 200px;
  height: auto;
  margin-bottom: 8px;
`;