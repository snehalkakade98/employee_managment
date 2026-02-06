
import axios from "axios";
import React,{useEffect,useState} from "react";
import { Link } from "react-router-dom";

const Create_user = ()=>{

  const [loading,setloading]=useState(false);
    const[values,setvalues]= useState({
        name:'',
        email:'',
        age:'',
        image:null
    })


     

    const handleSubmit = (event)=>{
        event.preventDefault();

        setloading(true);

          //  const formData = new FormData();
          // formData.append('name', values.name);
          // formData.append('email', values.email);
          // formData.append('age', values.age);
          // formData.append('image', values.image.name);

      //   axios.post("http://localhost:3000/users",formData,{ headers: {
      //   'Content-Type': 'multipart/form-data'
      // }})
       axios.post("http://localhost:3000/users",values)
        .then((res)=>{
             console.log(res.data);
             // ✅ Reset all fields
        setvalues({
          name: '',
          email: '',
          age: '',
           image: null
        });

        setloading(false);

        })
        .catch((error)=>console.log(error));
    }

    return(
        <>
      <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
        <div className="w-full md:w-1/2">
          <div className="bg-white p-6 rounded-2xl shadow-md">
        
            <h2 className="text-2xl font-bold mb-6 text-center">Create User</h2>
            
        
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Username</label>
                <input
                  type="text" value={values.name}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter username" name="name"
              onChange={(e)=>{setvalues({...values,name:e.target.value})}}
                />
      
              </div>
      
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="text"   value={values.email}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
       name="email"
                  placeholder="Enter email"
                     onChange={(e)=>{setvalues({...values,email:e.target.value})}}
                />
              </div>
      
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">age</label>
                <input
                  type="text"  value={values.age}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter age"
                     onChange={(e)=>{setvalues({...values,age:e.target.value})}}
                />
              </div>

                <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Photo</label>
          <input
            type="file"   onChange={(e)=>{setvalues({...values,image:e.target.files[0].name})}}
            className="w-full px-4  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"

          />

        </div>
    
      
              {/* Buttons */}
              <div className="flex justify-end gap-3">
                
                <button 
               
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  { loading ? "loading data...." : 'submit'}
                </button>
      
            <Link to="/axios/list" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 text-decoration-none"> Cancel </Link>
      
              </div>
            </form>
          </div>
        </div>
      </div>
        
        
        </>
    )
}
export default Create_user;