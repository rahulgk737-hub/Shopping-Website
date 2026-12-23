import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Category.css";

const Category = () => {

    const [cot, setCot] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/add')
            .then((res) => {
                setCot(res.data);
            })
            .catch((err) => {
                console.log(err);
            })
    }, []);

    const categories = Object.values(
        cot.reduce((acc, item) => {
            if (item.category && !acc[item.category]) {
                acc[item.category] = {
                    name: item.category,
                    image: item.image
                };
            }
            return acc;
        }, {})
    );

    return (
        <>
            <div className="category-container">

                <h1>Shop by Category</h1>

                <div className="category-grid">

                    {categories.map((item) => (
                        <div className="category-card" key={item.name}>

                            {item.image && (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                />
                            )}

                            <p>{item.name}</p>

                        </div>
                    ))}

                </div>

            </div>
        </>
    );
};

export default Category;