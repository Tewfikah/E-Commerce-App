import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../contexts/ShopContext'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { backendurl } from '../App'

const Verify = () => {

    const {token,setCartItem} = useContext(ShopContext)
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const success = searchParams.get('success');
    const orderId = searchParams.get('orderId');

    const verifyPayment = async () => {
        try {

            if (!token) {
                return null
            }
            const response = await axios.post( backendurl + "/imak/order/verifyStripe",{success,orderId},{headers:{token}})
            if (response.data.success) {
                setCartItem({})
                navigate('/orders')
            } else {
                console.log(response.data);
                
                navigate('/cart')
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    useEffect(() => {
        verifyPayment()
    }, [token])

  return (
    <div>
      
    </div>
  )
}

export default Verify
