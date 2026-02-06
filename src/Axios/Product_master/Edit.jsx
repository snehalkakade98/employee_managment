import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams,Link, useNavigate } from 'react-router-dom';

const Edit = () => {

const[loading,setloading]=useState(false);
const[values,setvalues]=useState({
    name:'',
        description:'',
        price:'',
        category:'',
        stock:'',
});
const{id} = useParams();
const Navigate = useNavigate();

useEffect(()=>{
      
    axios.get("http://localhost:3000/products/"+id)
    .then((res)=>{
         setvalues(res.data);
    })
    .catch((error)=>{ console.log(error)})

},[])


// update data
const HandleUpdate = (e)=>{
   e.preventDefault();

   setloading(true);
   axios.put("http://localhost:3000/products/"+id, values)
   .then((res)=>{
         setloading(false);
         alert("data updated");
         Navigate('/products');

   })

}
  return (
      <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
        <div className="w-full md:w-1/2">
          <div className="bg-white p-6 rounded-2xl shadow-md">
        
            <h2 className="text-2xl font-bold mb-6 text-center">Create product</h2>
            
        
            <form onSubmit={HandleUpdate} >
              <div className="mb-2">
                <label className="block text-gray-700 font-semibold mb-2">Product name</label>
                <input
                  type="text" value={values.name}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter product name" onChange={(e)=>{setvalues({...values,name:e.target.value})}}/>
      
              </div>
      
              <div className="mb-2">
                <label className="block text-gray-700 font-semibold mb-2">description</label>
                <input
                  type="text"  value={values.description}
                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                 onChange={(e)=>{setvalues({...values,description:e.target.value})}}
                />
              </div>
      
              <div className="mb-2">
                <label className="block text-gray-700 font-semibold mb-2">price</label>
                <input
                  type="number" value={values.price}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter price"
                 onChange={(e)=>{setvalues({...values,price:e.target.value})}}
                />
              </div>

                <div className="mb-2">
                <label className="block text-gray-700 font-semibold mb-2">category</label>
                <input
                  type="text" value={values.category}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter category" onChange={(e)=>{setvalues({...values,category:e.target.value})}}/>
              </div>

                <div className="mb-2">
                <label className="block text-gray-700 font-semibold mb-2">stock</label>
                <input
                  type="number" value={values.stock}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter stock" 
                     onChange={(e)=>{setvalues({...values,stock:e.target.value})}}
                />
              </div>
    
      
              {/* Buttons */}
              <div className="flex justify-end gap-3">
                
                <button 
               
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
{ loading ? "loading data":"submit"}
                </button>
      
            <Link to="/products" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 text-decoration-none"> Cancel </Link>
      
              </div>
            </form>
          </div>
        </div>
      </div>
      
  )
}

export default Edit