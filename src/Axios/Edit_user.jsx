
import React,{useEffect,useState} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";


const Edit_user = ()=>{

  const navigate = useNavigate();

 
  const [values,setvalues]=useState({
     name:'',
     email:'',
     age : '',

  })

  // get edit data
  const {id} = useParams();
  console.log(id);

    useEffect(()=>{

      axios.get("http://localhost:3000/users/"+id)
      .then((res)=>setvalues(res.data))
      .catch((error)=>console.log(error));

    },[])


    //  update data
    const HandleForm =(event)=>{
          event.preventDefault();
         axios.put("http://localhost:3000/users/"+ id, values)
          .then((res)=>{

             console.log(res.data)
             if(res.data){
                navigate('/axios/list');
             }
          })
          .catch((error)=>console.log(error))
    }
    return(
        <>
      <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
        <div className="w-full md:w-1/2">
          <div className="bg-white p-6 rounded-2xl shadow-md">
        
            <h2 className="text-2xl font-bold mb-6 text-center">Edit User</h2>
            
        
            <form onSubmit={HandleForm}>
              {/* Username */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Username</label>
                <input
                  type="text" value={values.name} onChange={(e)=>{setvalues({...values,name:e.target.value})}}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      
                  placeholder="Enter username"
                />
      
              </div>
      
              {/* Email */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="text"   value={values.email} onChange={(e)=>{setvalues({...values,email:e.target.value})}}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      
                  placeholder="Enter email"
                />
              </div>
      
              {/* Last Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">age</label>
                <input
                  type="text" value={values.age} onChange={(e)=>{setvalues({...values,age:e.target.value})}}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter age"
                />
              </div>
      
                
      
          
      
              {/* Buttons */}
              <div className="flex justify-end gap-3">
                
                <button 
               
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Submit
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
export default Edit_user;