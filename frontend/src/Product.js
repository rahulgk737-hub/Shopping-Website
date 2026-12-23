import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import './Product.css'
import Button from '@mui/material/Button';
import axios from 'axios'

const Product = () => {

const [Product,setProduct] = useState({
    productname:sessionStorage.getItem("productname") || "",
    category:sessionStorage.getItem("category") || "",
    price:sessionStorage.getItem("price") || "",
    pricediscounted:sessionStorage.getItem("pricediscounted") || "",
    offerpercentage:sessionStorage.getItem("offerpercentage") || "",
    Ratings:sessionStorage.getItem("Ratings") || "",
    Ratingusers:sessionStorage.getItem("Ratingusers") || "",
    image:sessionStorage.getItem("image") || "",
    description:sessionStorage.getItem("description") || "",
    stock:sessionStorage.getItem("stock") || ""
})

const handleChange = (e) => {
     setProduct({...Product,[e.target.name]:e.target.value})
     sessionStorage.setItem(e.target.name,e.target.value)
}

const handleSubmit = async () => {
    try {
        const res = await axios.post('http://localhost:5000/add',Product)
        console.log(res.data)
        alert("Product Added Successfully")
    }
    catch(err) {
        console.log(err)
    }
}

return (
    <>
    <div className='text'>
    <TextField onChange={handleChange} label="Productname" name='productname' value={Product.productname}/>
    <TextField onChange={handleChange} label="Category" name='category' value={Product.category}/>
    <TextField onChange={handleChange} label="Price" name='price' value={Product.price}/>
    <TextField onChange={handleChange} label="Pricediscounted" name='pricediscounted' value={Product.pricediscounted}/>
    <TextField onChange={handleChange} label="Offerpercentage" name='offerpercentage' value={Product.offerpercentage}/>
    </div>

    <div className='text'>
    <TextField onChange={handleChange} label="Ratings" name='Ratings' value={Product.Ratings}/>
    <TextField onChange={handleChange} label="Ratingusers" name='Ratingusers' value={Product.Ratingusers}/>
    <TextField onChange={handleChange} label="Image" name='image' value={Product.image}/>
    <TextField onChange={handleChange} label="Description" name='description' value={Product.description}/>
    <TextField onChange={handleChange} label="Stock" name='stock' value={Product.stock}/>
    </div>

    <div>
        <Button variant='contained' onClick={handleSubmit}>Add Product</Button>
    </div>
    </>
)
}

export default Product