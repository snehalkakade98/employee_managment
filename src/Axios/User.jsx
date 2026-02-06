import axios from "axios";
import React,{useEffect,useState} from "react";
import { Link } from "react-router-dom";


const User = ()=>{
    const[data,setdata]=useState([]);
    const[loading,setloading]=useState(false);

    useEffect(()=>{
          userData();
        
    },[])

    // get data
    const userData = ()=>{
            setloading(true)

       axios.get("http://localhost:3000/users")
         .then((res)=>{
    
            setdata(res.data)
            setloading(false)
        
         })
         .catch((error)=>console.log(error))
    }

    // **** delete data

   const DeleteData = (id) => {
  const isConfirmed = window.confirm("Are you sure you want to delete?");
  if (!isConfirmed) return; 

  axios.delete(`http://localhost:3000/users/${id}`)
    .then((res) => {
      alert("Data deleted successfully!");
      userData(); 
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to delete data.");
    });
};


    return(
        <>
         <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
  <div className="w-full md:w-1/8">
    <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="d-flex justify-content-between mt-2">
          <div></div>
          <div>    <p className="text-red-700 font-bold text-xl text-center mt-2">Get Data using API</p></div>
          <div> <Link to="/axios/user/create" className="btn btn-primary" >Add user</Link> </div>


        </div>
     
        
       <div className="overflow-x-auto">
  <table className="min-w-full border border-gray-300">
    <thead className="bg-gray-200">
      <tr>
        <th className="text-left p-2 border border-gray-300">#</th>
        <th className="text-left p-2 border border-gray-300">Name</th>
        <th className="text-left p-2 border border-gray-300">Email</th>
        <th className="text-left p-2 border border-gray-300">Age</th>



        <th className="text-left p-2 border border-gray-300">Action</th>
      </tr>
    </thead>
    <tbody>
        {

          loading ? (

            <tr><td colSpan="5" className="text-center p-4">Please wait...</td></tr>

          ) : 

            data?.map((users,index)=>{
                return(

<tr  className="hover:bg-gray-100" key={users.id}>
         <td className="p-2 border border-gray-300">{index+1} </td>

         <td className="p-2 border border-gray-300">{users.name} </td>
        <td className="p-2 border border-gray-300">{users.email}</td>
         <td className="p-2 border border-gray-300">{users.age}</td>

       
       


        <td className="p-2 border border-gray-300">
           <Link to={`/axios/user/${users.id}`} className="btn btn bg-primary text-decoration-none">View</Link> &ensp;&ensp;
           <button onClick={()=>DeleteData(users.id)} className="btn btn bg-danger text-decoration-none" >Delete</button>
         </td>
       </tr>

                )
            })
        }





    </tbody>
  </table>
</div>
</div></div></div>

        </>
    )
}
export default User;