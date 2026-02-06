import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Products = () => {
    const[data,setdata]=useState([]);
    const[loading,setloading]=useState(false);

    useEffect(()=>{

      productData();
    },[])


    // without axios
//  const productData = async()=>{
//     setloading(true);
//       const url = "http://localhost:3000/products";
//       let response = await fetch(url);
//       response = await response.json();
//       console.log(response);
//       setloading(false);
//       setdata(response);
//  }


    const productData =()=>{
        setloading(true);

        
        axios.get("http://localhost:3000/products")
        .then((res)=>{
          setloading(false);
          console.log(res.data);
          setdata(res.data);
        }).catch((error)=>{ console.log(error)})
    }

   const DeleteData = (id)=>{
       const isConfirmed = window.confirm("are u sure want to delte ?")
       if(!isConfirmed) return;

       axios.delete("http://localhost:3000/products/"+id)
       .then((res)=>{
           alert('data delete successfully')
           productData();
       })
       .catch((error)=>{ console.log(error)})

   }


  return (
    
     <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
  <div className="w-full md:w-1/8">
    <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="d-flex justify-content-between mt-2">
          <div></div>
          <div>    <p className="text-red-700 font-bold text-xl text-center mt-2">Get Data using API</p></div>
          <div> <Link to="/product/create" className="btn btn-primary" >Add product</Link> </div>


        </div>
     
        
       <div className="overflow-x-auto">
  <table className="min-w-full border border-gray-300 table table-bordered table-hover table-striped">
    <thead className="bg-gray-200">
      <tr>
        <th className="text-left p-2 border border-gray-300">id</th>
        <th className="text-left p-2 border border-gray-300">Product Name</th>
        <th className="text-left p-2 border border-gray-300">description</th>
        <th className="text-left p-2 border border-gray-300">price</th>
        <th className="text-left p-2 border border-gray-300">category</th>
        <th className="text-left p-2 border border-gray-300">stock</th>
        <th className="text-left p-2 border border-gray-300">Action</th>
      </tr>
    </thead>
    <tbody>
      

      {
         loading ? (
                 <tr><td>please wait ...........</td></tr>)
         :
          
         data?.map((product,index)=>{

            return(
                 <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.description}</td>
                    <td>{product.price}</td>
                    <td>{product.category}</td>
                    <td>{product.stock}</td>
                    <td>
                        <Link className="btn btn bg-primary text-decoration-none" to={`/product/${product.id}`} >Edit</Link> &nbsp;
                        <button className="btn btn bg-danger text-decoration-none" onClick={()=>DeleteData(product.id)}  >Delete</button>

                    </td>

               
                 </tr>
            )
         })

      }



    </tbody>
  </table>
</div>
</div></div></div>

  )
}

export default Products