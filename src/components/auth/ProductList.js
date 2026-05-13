import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function ProductList() {

    var [products, setProducts]=useState([]);
    const user = useSelector(store => store.auth.user);

    function fetchProducts(){
        axios.get('https://worksheet-product.mashupstack.com/product', {
            headers: {
                Authorization: `Bearer ${user.token}`
            }
        }).then(response=>{
            setProducts(response.data);
            console.log(response);
        })

    }
    useEffect(()=>{
        if (user) {
            fetchProducts();
        }
    },[user])

    return (
    <div className="container mt-4">
        {products.length === 0 ? (
            <p>No products available.</p>
        ) : (
            <ul className="list-group">
                {products.map((product) => (
                    <li key={product.id} className="list-group-item">
                        <h5>{product.name}</h5>
                        <p>{product.description}</p>
                        <p>Price: ₹{product.price}</p>
                        <p>Quantity: {product.quantity}</p>
                    </li>
                ))}
            </ul>
        )}
    </div>
);
}
export default ProductList;