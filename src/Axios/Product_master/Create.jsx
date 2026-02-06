import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';


const Create = () => {
   const[loading,setloading]=useState(false);
   const[categorie,setcategories]=useState([]);

    const[values,setvalues]=useState({
        name:'',
        description:'',
        price:'',
        category:'',
        stock:'',

        })

        //without axios

//          const HandleForm =async(e)=>{
//   e.preventDefault();
//     setloading(true);

//      const url = "http://localhost:3000/products";
//      let response = await fetch(url,{
//          method:'post',
//          body:JSON.stringify(values)
//      })
//      response= await response.json();
//      console.log(response);

//     setloading(false);
//           alert("data submitted successfully")
//           setvalues({
//         name:'',
//         description:'',
//         price:'',
//         category:'',
//         stock:'',

//         })
//  }


// with axios
 const HandleForm =(e)=>{
  e.preventDefault();
    setloading(true);
     axios.post("http://localhost:3000/products",values)
     .then((res)=>{
          console.log(res.data);
          setloading(false);
          alert("data submitted successfully")
          setvalues({
        name:'',
        description:'',
        price:'',
        category:'',
        stock:'',

        })
     })
 }


 // get catagory
 useEffect(()=>{
  categories();
 },[])

 const categories =()=>{

   axios.get("http://localhost:3000/categories")
   .then((res)=>{ console.log(res.data)
      setcategories(res.data);

   })
   .catch((error)=>{ console.log(error)})
 }
  return (
    
      <>
      <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
        <div className="w-full md:w-1/2">
          <div className="bg-white p-6 rounded-2xl shadow-md">
        
            <h2 className="text-2xl font-bold mb-6 text-center">Create product</h2>
            
        
            <form onSubmit={HandleForm} >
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
                {/* <input
                  type="text" value={values.category}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter category"
                    onChange={(e)=>{setvalues({...values,category:e.target.value})}}
                /> */}

                <select  value={values.category}  onChange={(e)=>{setvalues({...values,category:e.target.value})}} className="w-full pt-0 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option value="0">select</option>
                  {
                      categorie?.map((categorie,index)=>{
                         return (
                               <option key={categorie.id} value={categorie.categoryName}>{categorie.categoryName}</option>
                         )
                      })
                  }
                </select>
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
      
      
      </>







  )
}

export default Create