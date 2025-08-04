import React, { useState } from 'react'
import axios from 'axios'
function Registration() {
    let [Username,setUsername]=useState('')
    let [Password,setPassword]=useState('')
 const handleSubmit = (e) => {
    e.preventDefault();
    
    axios.post('http://localhost:500/auth/register', {
        username:Username,
        password:Password
    })
    .then((response) => {
        console.log("Success:", response.data);
        // optional: navigate or show success message
    })
    .catch((error) => {
        console.error("Error:", error);
    });

   // console.log(username, password); // for debugging
};

  return (
     <div>
       <form onSubmit={handleSubmit}>
        <table>
             <tbody>
                <tr>
                    <td><label>email</label></td>
                    <td><input type='email' placeholder='enter email' onChange={(e)=>{setUsername(e.target.value)}} ></input></td>
                </tr>
                 <tr>
                    <td><label>Password</label></td>
                    <td><input type='password' placeholder='enter password' onChange={(e)=>{setPassword(e.target.value)}}></input></td>
                </tr>
              
             </tbody>
              
        </table>
         <button type='submit'>Submit</button>
        </form>
     </div>
  )
}

export default Registration