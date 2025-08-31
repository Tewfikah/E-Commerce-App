import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../contexts/ShopContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import { backendurl } from '../App'

const PlaceOrder = () => {
  

  const [method, setMethod] = useState('cod');
  const navigate = useNavigate();
  const {token, cartItem, setCartItem, totalPrice,products, delivery_fee} = useContext(ShopContext)

  const [formData , setFormData] =useState({
    firstName: '',
    lastName : '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData(data => ({...data, [name]: value}));

  }

  const onSubmitHandler =async (event) => {
    event.preventDefault();
    try {
      let orders =[];
      for(const i in cartItem){
        for (const j in cartItem[i]){
          if (cartItem[i][j] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === i))
            if (itemInfo) {
              itemInfo.size = j;
              itemInfo.quantity = cartItem[i][j];
              orders.push(itemInfo)
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orders,
        amount: totalPrice() + delivery_fee
      }

      switch (method) {
        case 'cod':
           const response = await axios.post( backendurl + "/imak/order/place", orderData, {headers:{token}})
           if (response.data.success) {
              setCartItem({})
              navigate('/orders')
           } else{
            toast.error(response.data.message)
           }
          break;

        case 'stripe':
          
          const responseStripe = await axios.post( backendurl + "/imak/order/stripe", orderData, {headers:{token}})
          
          if (responseStripe.data.success) {
            const  {session_url} = responseStripe.data;
            window.location.replace(session_url)
          }else{
            toast.error(responseStripe.data.message)
          }
          break;
      
        default:
          break;
      }
      
    } catch (error) {
      
    }
  }


  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-4 sm:pt-14 min-h-[80vh] border-t'>
      {/* left side */}
       <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
          <div className="text-xl sm:text-2xl my-3">
            <Title text1={'DELIVERY'} text2={'INFORMATION'} />
          </div>
          <div className="flex gap-3">
            <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} type="text" placeholder='First Name' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
            <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} type="text" placeholder='Last Name' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
          </div>
          <input required onChange={onChangeHandler} name='email' value={formData.email} type="email" placeholder='Email Address' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
          <input required onChange={onChangeHandler} name='street' value={formData.street} type="text" placeholder='Street' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
          <div className="flex gap-3">
            <input required onChange={onChangeHandler} name='city' value={formData.city} type="text" placeholder='City' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
            <input required onChange={onChangeHandler} name='state' value={formData.state} type="text" placeholder='State' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
          </div>
          <div className="flex gap-3">
            <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} type="number" placeholder='ZipCode' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
            <input required onChange={onChangeHandler} name='country' value={formData.country} type="text" placeholder='Country' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
          </div>
          <input required onChange={onChangeHandler} name='phone' value={formData.phone} type="number" placeholder='Phone Number' className="border border-gray-300 outline-none rounded py-1 5 px-3.5 w-full" />
       </div>

       {/* right side */}
       <div className="mt-8">
          <div className="mt-8 min-w-80">
            <CartTotal /> 
          </div>

          <div className="mt-12">
            <Title text1={'PAYMENT'} text2={'METHOD'} /> 
            {/* payment method selection  */}
            <div className="flex gap-3 flex-col lg:flex-row">
                <div onClick={() => setMethod('stripe')} className="flex items-center gap-3 border border-gray-200 p-2 px-3 cursor-pointer">
                  <p className={`min-w-3 5 h-3 5 border border-gray-200 rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
                  <img src={assets.stripe_logo} alt="" className="h-5 mx-4" />
                </div>
                <div  onClick={() => setMethod('razorpay')} className="flex items-center gap-3 border border-gray-200 p-2 px-3 cursor-pointer">
                  <p className={`min-w-3 5 h-3 5 border border-gray-200 rounded-full ${method === 'razorpay' ? 'bg-green-300' : ''}`}></p>
                  <img src={assets.razorpay_logo} alt="" className="h-5 mx-4" />
                </div>
                <div  onClick={() => setMethod('cod')} className="flex items-center gap-3 border border-gray-200 p-2 px-3 cursor-pointer">
                  <p className={`min-w-3 5 h-3 5 border border-gray-200 rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
                  <p className="text-gray-500 text-sm font-medium mx-4">CASH ON DEIVERY</p>
                </div>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button type='submit' className=" bg-black text-white px-16 py-3 text-sm hover:bg-gray-600">ORDER</button>
          </div>

       </div>
    </form>
  )
}

export default PlaceOrder
