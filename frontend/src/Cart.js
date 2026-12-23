import React, { useEffect, useState } from "react";
import { Box, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(savedCart);
    } catch (error) {
      console.error("Failed to parse cart from localStorage:", error);
      setCart([]);
    }
  }, []);

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cart.reduce((sum, item) => {
    const unitPrice = Number(item.pricediscounted || item.price || 0);
    const qty = Number(item.quantity || 1);
    return sum + unitPrice * qty;
  }, 0);

  const handleBuyNow = () => {
    alert(`Order placed successfully! Total amount: ₹${total}`);
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <Box sx={{ padding: 4, maxWidth: 1000, margin: "auto" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        My Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="h6">Your cart is empty!</Typography>
      ) : (
        <>
          {cart.map((item) => {
            const unitPrice = Number(item.pricediscounted || item.price || 0);
            const qty = Number(item.quantity || 1);

            return (
              <Card
                key={item._id}
                sx={{ display: "flex", mb: 2, padding: 2, alignItems: "center" }}
              >
                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.productname}
                  sx={{ width: 120, height: 120, objectFit: "contain" }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">{item.productname}</Typography>
                  <Typography>Price: ₹{unitPrice}</Typography>
                  <Typography>Quantity: {qty}</Typography>
                  <Typography>Subtotal: ₹{unitPrice * qty}</Typography>
                </CardContent>
                <Button
                  color="error"
                  variant="contained"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </Button>
              </Card>
            );
          })}

          <Box
            sx={{
              mt: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              Total: ₹{total}
            </Typography>
            <Button
              variant="contained"
              color="success"
              size="large"
              onClick={handleBuyNow}
            >
              Buy Now
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Cart;