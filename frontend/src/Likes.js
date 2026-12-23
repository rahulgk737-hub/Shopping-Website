import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";
import { FiHeart } from "react-icons/fi";
import {
  getLikedProducts,
  LIKES_UPDATED_EVENT,
  removeLikedProduct,
} from "./likesUtils";

/**
 * Display and manage products liked by the user.
 */
const Likes = () => {
  const [likedItems, setLikedItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const syncLikes = () => setLikedItems(getLikedProducts());
    syncLikes();

    window.addEventListener(LIKES_UPDATED_EVENT, syncLikes);
    window.addEventListener("storage", syncLikes);
    return () => {
      window.removeEventListener(LIKES_UPDATED_EVENT, syncLikes);
      window.removeEventListener("storage", syncLikes);
    };
  }, []);

  const handleUnlike = (productId) => {
    setLikedItems(removeLikedProduct(productId));
  };

  const addToCart = (item) => {
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      cart = [];
    }

    const existingItem = cart.find((product) => product._id === item._id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: "1200px", margin: "0 auto" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold", textAlign: "center" }}>
        Liked Products
      </Typography>

      {likedItems.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            You haven&apos;t liked any products yet.
          </Typography>
          <Button variant="contained" onClick={() => navigate("/shop")}>
            Browse Shop
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4,
          }}
        >
          {likedItems.map((item) => (
            <Card
              key={item._id}
              sx={{
                width: 260,
                display: "flex",
                flexDirection: "column",
                borderRadius: 2.5,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                position: "relative",
              }}
            >
              {item.offerpercentage && (
                <Chip
                  label={item.offerpercentage}
                  color="error"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    fontSize: "0.72rem",
                    height: 22,
                    fontWeight: "bold",
                  }}
                />
              )}

              <IconButton
                aria-label={`Unlike ${item.productname}`}
                onClick={() => handleUnlike(item._id)}
                sx={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  "&:hover": { backgroundColor: "#fff" },
                }}
              >
                <FiHeart size={18} color="#e53935" fill="#e53935" />
              </IconButton>

              <CardMedia
                component="img"
                height="160"
                image={item.image}
                alt={item.productname}
                sx={{ objectFit: "contain", padding: 2, backgroundColor: "#f8f9fa" }}
              />

              <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {item.productname}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                  {item.category}
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "auto" }}>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
                    ₹{item.pricediscounted || item.price}
                  </Typography>

                  {item.Ratings && (
                    <Typography
                      variant="caption"
                      sx={{
                        backgroundColor: "#388e3c",
                        color: "white",
                        px: 1,
                        py: 0.3,
                        borderRadius: 1,
                        fontWeight: "bold",
                      }}
                    >
                      ★ {item.Ratings}
                    </Typography>
                  )}
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Likes;