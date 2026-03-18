import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
const [checks, setChecks] = useState([]);
const navigate = useNavigate();
useEffect(()=>{

    fetch(`http://localhost:3000/shoe/${id}`)
    .then(data=>data.json())
    .then(data=>setChecks(data))
    .catch(err=>console.log(err))
},[id]);
function checkout() {
  return (
    <div>
        {
            checks.map((check)=>(
                <div className='checkoutbox'>
                    <div>
                        <img src={check.shoe_pic} alt="" />
                    </div>
                    <div></div>
                </div>
            ))
        }
    </div>
  )
}

export default checkout