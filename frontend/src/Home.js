import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { CardMedia, Typography, Box } from "@mui/material";

const Home = () => {
    const [count, setCount] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/add')
            .then((res) => {
                setCount(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 3,
                    marginTop: 3,
                    padding: 2
                }}
            >

                {count.map((item) => (
                    <Box
                        key={item._id}
                        sx={{
                            textAlign: 'center',
                            padding: 2
                        }}
                    >

                        <Link to='/Shop'>
                            <CardMedia
                                component="img"
                                height="160"
                                image={item.image}
                                alt={item.productname}
                                sx={{
                                    objectFit: 'contain',
                                    backgroundColor: '#ffffffff'
                                }}
                            />

                            <Typography
                                variant="subtitle1"
                                sx={{ fontWeight: 700, mt: 1 }}
                            >
                                {item.productname}
                            </Typography>
                        </Link>

                    </Box>
                ))}

            </Box>
        </>
    );
};

export default Home;