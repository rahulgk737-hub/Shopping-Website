import React, { useEffect, useState } from "react";
import './Shop.css';
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Card, CardMedia, CardContent, Typography, Box, Chip, Button, IconButton
} from '@mui/material';
import { FiHeart } from 'react-icons/fi';
import {
  getLikedProducts,
  isProductLiked,
  LIKES_UPDATED_EVENT,
  toggleLikedProduct
} from './likesUtils';

const Shop = () => {
  const [show, setShow] = useState([]);
  const [likedItems, setLikedItems] = useState(() => getLikedProducts());
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedCategory = searchParams.get("category");
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  useEffect(() => {
    axios.get('http://localhost:5000/add')
      .then((res) => {
        setShow(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    const syncLikes = () => setLikedItems(getLikedProducts());
    window.addEventListener(LIKES_UPDATED_EVENT, syncLikes);
    window.addEventListener("storage", syncLikes);
    return () => {
      window.removeEventListener(LIKES_UPDATED_EVENT, syncLikes);
      window.removeEventListener("storage", syncLikes);
    };
  }, []);

  const handleToggleLike = (item) => {
    setLikedItems(toggleLikedProduct(item));
  };

  const filteredItems = show.filter((item) => {
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;

    const matchesSearch = searchQuery
      ? item.productname?.toLowerCase().includes(searchQuery) ||
        item.category?.toLowerCase().includes(searchQuery)
      : true;

    return matchesCategory && matchesSearch;
  });

  const AddToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((product) => product._id === item._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...item,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };

  return (
    <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: '1200px', margin: '0 auto' }}>
      <h2 className="font">
        {searchQuery ? `Search: "${searchParams.get("search")}"` : selectedCategory || "Category"}
      </h2>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 6,
          marginTop: 3,
          marginTrim: 'both'
        }}
      >
        {filteredItems.map((item) => {
          const liked = isProductLiked(likedItems, item._id);

          return (
          <Card
            key={item._id}
            sx={{
              width: 260,
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 2.5,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              position: 'relative',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'translateY(-4px)' }
            }}
          >
            {item.offerpercentage && (
              <Chip
                label={item.offerpercentage}
                color="error"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  fontSize: '0.72rem',
                  height: 22,
                  fontWeight: 'bold',
                  textTransform: 'uppercase'
                }}
              />
            )}

            <IconButton
              aria-label={liked ? `Unlike ${item.productname}` : `Like ${item.productname}`}
              onClick={() => handleToggleLike(item)}
              sx={{
                position: 'absolute',
                top: 6,
                right: 6,
                zIndex: 1,
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                '&:hover': { backgroundColor: '#fff' }
              }}
            >
              <FiHeart
                size={18}
                color={liked ? '#e53935' : '#555'}
                fill={liked ? '#e53935' : 'none'}
              />
            </IconButton>

            <CardMedia
              component="img"
              height="160"
              image={item.image}
              alt={item.productname}
              sx={{ objectFit: 'contain', padding: 2, backgroundColor: '#f8f9fa' }}
            />

            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2, '&:last-child': { pb: 2 } }}>
              <Typography variant="subtitle1" component="div" sx={{ fontWeight: 700, mb: 0.5 }}>
                {item.productname}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  lineHeight: 1.4,
                  minHeight: '4.2em'
                }}
              >
                {item.description}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                  ₹{item.pricediscounted || item.price}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    backgroundColor: '#388e3c',
                    color: 'white',
                    px: 1,
                    py: 0.3,
                    borderRadius: 1,
                    fontWeight: 'bold'
                  }}
                >
                  ★ {item.Ratings}
                </Typography>
              </Box>

              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={() => AddToCart(item)}
              >
                Add to Cart
              </Button>

            </CardContent>
          </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Shop;