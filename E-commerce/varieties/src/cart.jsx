import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Menubar from './menubar';
import Footer from './Footer';

function Cart() {
    const [carts, setCarts] = useState([]); 
    useEffect(()=>{
        fetch('http://localhost:3000/cart')
        .then(data=>data.json())
        .then(data=>setCarts(data))
        .catch(err=>console.log(err))
    },[]);

    const removeCart = async (id)=>{
        axios.delete(`http://localhost:3000/cart/${id}`)
        .then(alert(" cart item is deleted "));
    }

    const updateQuantity = async (id, newQuantity) => {
    await axios.patch(`http://localhost:3000/cart/${id}`, {
      quantity: newQuantity+0
    })

     setCarts(carts.map(cart =>
      cart.id === id ? { ...cart, quantity: newQuantity } : cart));
    }
  return (
    <>
   <div>
    <Menubar/>
   </div>
    <div className='cart'>
        {
            carts.length > 0 ?(
           carts.map((cart)=>{
          return <div key={cart.id} className='d-flex gap-2' >
            <div>
                <img src={cart.image} alt="shoe_image" height={'110px'} width={'100px'}/>
            </div>
                <div className='cart-details'>
                    <h5>{cart.name}</h5>
                    <p>{cart.price}</p>
                    <div className='quantity'>
                         <i className="bi bi-dash-circle" onClick={()=>updateQuantity(cart.id, cart.quantity-1)}
                        disabled={cart.quantity <= 1}></i>
                    <span>{cart.quantity}</span>
                    <i className="bi bi-plus-circle" onClick={()=>updateQuantity(cart.id, cart.quantity+1)}></i>
                    </div>
                    
                    <div className='cart-button'>
                        <button className='btn btn-danger' onClick={()=>removeCart(cart.id)}><i className='bi bi-trash'></i></button>
                        <button className='buy btn btn-success ms-1'>BUY</button>
                    </div>

                </div>
            </div>
           })):(
            <p>Loading...</p>
           )
        }
        
    </div>
    <div>
        <Footer/>
    </div>
    </>
  )
}

export default Cart