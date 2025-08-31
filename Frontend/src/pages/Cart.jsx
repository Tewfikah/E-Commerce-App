import React, { useContext, useEffect, useState } from 'react'
import {ShopContext} from '../contexts/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
 const {products,currency,cartItem,updateCartValue}  = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
    for (const i in cartItem){
      for (const j in cartItem[i]){
          
              if (cartItem[i][j] > 0){
                tempData.push({
                  _id: i,
                  size: j,
                  quantity: cartItem[i][j]
                })
              }
            
          }
        }
      
       setCartData(tempData);
    }   
  },[cartItem,products])


  return (
    <div className='border-t pt-14'>
      <div className="text-2xl mb-3">
        <Title text1={"YOUR"} text2={"ORDERS"} />
      </div>
      <div>
        {
          cartData.map((item, key) => {
            const productData = products.find((product) => product._id === item._id);
            return(
              <div key={key} className={`py-4 border-t  text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4 ${key===cartData.length-1 ? 'border-b' : ''}`}>
                <div className="flex items-start gap-6">
                  <img src={productData.image[0]} alt="" className="w-14 sm:w-20" />
                  <div>
                    <p className="text-sm sm:text-lg font-medium">{productData.name}</p>
                    <div className="flex items-center gap-5 mt-2">
                      <p>{currency}{productData.price}</p>
                      <p className="sm:px-3 px-2 sm:py-1 border border-gray-300 rounded-lg bg-slate-50">{item.size}</p>
                    </div>
                  </div>
                </div>
                <input onChange={(e) => e.target.value === '' || e.target.value === '0' ? null : updateCartValue(item._id,item.size,Number(e.target.value))} type="number" min={1} defaultValue={item.quantity} className="border border-gray-300 rounded max-w-10 sm:max-w-20 px-1 sm:px-2 py-1" />
                <img src={assets.bin_icon} alt="" onClick={() => updateCartValue(item._id, item.size, 0)} className="w-4 mr-4 sm:w-5 cursor-pointer" />
              </div>
            )
          })
        }
      </div>

      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button onClick={() => navigate('/placeorder')} className="bg-black text-white cursor-pointer text-sm hover:bg-gray-600 my-8 px-8 py-3">
                CHECK IN
            </button>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Cart
