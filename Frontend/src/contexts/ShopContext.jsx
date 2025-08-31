import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { backendurl} from '../App'

 

export const ShopContext = createContext();



 const ShopContextProvider = (props) => {
    const currency = "$";
    const delivery_fee = 10;
    const [search, setSearch] = useState('');
    const [showSearchBar, setShowSearchBar] = useState(false);
    const [products, setProducts] = useState([]);
    const [cartItem, setCartItem] = useState({});
    const [token, setToken] = useState('');
   
    



    const addToCart = async (itemId, size) => {
        let cartData = structuredClone(cartItem)
        if (!size) {
            toast.error('Select Product Size');
            return
        }

        if (cartData[itemId]){
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else{
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItem(cartData);
        if (token) {
            try {
                axios.post( backendurl + "/imak/cart/add", {itemId, size}, {headers:{token}})
            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }
    }

    const cartCount = () => {
        let count = 0;
        for (const i in cartItem){
            for (const j in cartItem[i]){
                try {
                    if (cartItem[i][j] > 0){
                        count += cartItem[i][j];
                    }
                } catch (error) {
                    
                }
            }
        }
        return count;
    }

    const updateCartValue =async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItem);
        cartData[itemId][size] = quantity ;
        setCartItem(cartData);
        if (token) {
            try {
              await axios.post(backendurl + "/imak/cart/update", {itemId, size,quantity}, {headers:{token}})
            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }
    }

    const totalPrice = () => {
        let totalAmount = 0;
        for(const i in cartItem){
            let iteminfo = products.find((product) => product._id === i);
            for (const j in cartItem[i]){
                try {
                    if (cartItem[i][j] > 0) {
                        totalAmount += iteminfo.price * cartItem[i][j];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }
    const getProducts = async () => {
        try {
            const response =  await axios.get( backendurl + "/imak/product/list");
           if (response.data.success) {
             setProducts(response.data.products);
           } else {
             toast.error(response.data.message)
           }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    const getCart = async ( token ) => {
        try {
            
            const response= await axios.post(backendurl + "/imak/cart/get", {},{headers:{token}})
            if (response.data.success){
                setCartItem(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    useEffect(() =>{
        getProducts();
    },[])

    useEffect(() =>{
        if (!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'))
            getCart(localStorage.getItem('token'));
        }
    },[])

    const value = {
        products, currency, delivery_fee,search, setSearch,showSearchBar, setShowSearchBar,cartItem,addToCart,cartCount,updateCartValue,totalPrice, token, setToken,setCartItem
    }


   

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
 }

 export default ShopContextProvider;