import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import {toast} from 'react-toastify'
import { backendurl } from '../App'

const Add = ({token}) => {

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name , setName] = useState("");
  const [description , setDescription] = useState("");
  const [price , setPrice] = useState("");
  const [category , setCategory] = useState("Headset");
  const [colour , setColour] = useState("White");
  const [bestseller , setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmitHandler =async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData()
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", colour);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post( backendurl + "/imak/product/add" , formData, {headers: {token}})

      if (response.data.success) {
        toast.success(response.data.message);
        setName('')
        setDescription('');
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice('')
      }else{
        toast.error(response.data.message);
      }
      
    } catch (error) {
      console.log(error);
      toast.error(response.data.message);
    }
  }









  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'> 
      <div>
        <p className='mb-3 text-bold text-xl'>Upload Image</p>
      </div>
      <div className='flex gap-2'>
        <label htmlFor="image1">
          <img className='w-20'  src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
          <input onChange={(e)=> setImage1(e.target.files[0])}  type="file" hidden id='image1'/>
        </label>  
        <label htmlFor="image2">
          <img className='w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
          <input onChange={(e)=> setImage2(e.target.files[0])} type="file" hidden id='image2'/>
        </label>
        <label htmlFor="image3">
          <img className='w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
          <input onChange={(e)=> setImage3(e.target.files[0])} type="file" hidden id='image3'/>
        </label>
        <label htmlFor="image4">
          <img className='w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
          <input onChange={(e)=> setImage4(e.target.files[0])} type="file" hidden id='image4'/>
        </label>
      </div>
      <div className='w-full'>
        <p className='mb-2'>Product Name</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Product Name'required/>
      </div>
      <div className='w-full'>
        <p className='mb-2'>Product Description</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description}  className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Description Here'required/>
      </div>
      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Category</p>
          <select onChange={(e) => setCategory(e.target.value)}  className='w-full px-3 py-2' >
            <option value="Headset">Headset</option>
            <option value="EarPad">EarPad</option>
            <option value="SmartWatch">SmartWatch</option>
          </select>
        </div>
        <div>
        <p className='mb-2'>Colour</p>
          <select onChange={(e) => setColour(e.target.value)} className='w-full px-3 py-2'>
            <option value="White">White</option>
            <option value="Black">Black</option>
            <option value="Green">Green</option>
          </select>
        </div>
        <div className=''>
          <p className='mb-2'>Product Price</p>
          <input onChange={(e) => setPrice(e.target.value)} value={price} className='w-full sm:w-[120px] px-3 py-2' type="Number" required/>
        </div>
      </div>
      <div >
        <p className='mb-2' >Prduct Sizes</p>
        <div className='flex fl gap-3'> 
                  <div onClick={() => setSizes(prev => prev.includes("S") ? prev.filter((item) => item!=="S") : [...prev,"S"])}>
                    <p className={`${sizes.includes("S") ?" bg-[#2499e7] border border-[#2399e7]" : "   bg-slate-200 hover:bg-slate-300 hover:transition-all duration-300"} px-3 py-1  cursor-pointer `}>S</p>
                  </div>
                  <div  onClick={() => setSizes(prev => prev.includes("M") ? prev.filter((item) => item!=="M") : [...prev,"M"])}>
                    <p className={`${sizes.includes("M") ?" bg-[#2499e7] border border-[#2399e7]" : "   bg-slate-200 hover:bg-slate-300 hover:transition-all duration-300 "} px-3 py-1  cursor-pointer `}>M</p>
                  </div>
                  <div  onClick={() => setSizes(prev => prev.includes("L") ? prev.filter((item) => item!=="L") : [...prev,"L"])}>
                    <p className={`${sizes.includes("L") ?" bg-[#2499e7] border border-[#2399e7]" : "hover:bg-slate-300 hover:transition-all duration-300   bg-slate-200 "} px-3 py-1  cursor-pointer `}>L</p>
                  </div>
                  <div  onClick={() => setSizes(prev => prev.includes("XL") ? prev.filter((item) => item!=="XL") : [...prev,"XL"])}>
                    <p className={`${sizes.includes("XL") ?" bg-[#2499e7] border border-[#2399e7]" : "   bg-slate-200 hover:bg-slate-300 hover:transition-all duration-300"} px-3 py-1  cursor-pointer `}>XL</p>
                  </div>
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <input onChange={() => setBestseller(prev => !prev)} type="checkbox" checked={bestseller} id='bestseller' />
        <label className='cursor-pointer' htmlFor="bestseller">Bestseller</label>
      </div>
      <button className="w-28 py-3 mt-4 bg-black text-white rounded-xl hover:bg-gray-500 hover:transition-all duration-300">ADD</button>
    </form>
  )
}

export default Add
