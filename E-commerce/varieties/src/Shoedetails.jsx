import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Menubar from './menubar';
import Footer from './Footer';

function Shoedetails() {
  const { id } = useParams();
  const [details, setDetails] = useState();
  const [mainImage, setMainImage] = useState();
const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/shoe/${id}`)
      .then(res => res.json())
      .then(data => {setDetails(data)
        setMainImage(data.shoe_pic)
        setSelectedSize("");
        
      })
      .catch(err => console.log(err));
  }, [id]);


  if (!details) {
    return <p>Loading...</p>;
  }


  const addToCart = (details) => {
  fetch("http://localhost:3000/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      shoeId: details.id,
      name: details.name,
      price: details.price,
      size: selectedSize,
      image: mainImage,
      
    })
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Added to cart:", data);
      alert("Item added to cart!");
    })
    .catch((err) => console.log(err));
   
};


  return (
    <>
    <div>
      <Menubar/>
    </div>
    <div className='contain d-flex justify-content-around'>
      <div className='image'>
      <img src={mainImage} alt={details.name} />
      </div>
      <div>
      <h3 style={{fontSize:"50px"}}>{details.name}</h3>
      <p style={{fontSize:"20px"}}>Price: Rs.{details.price}</p>
      <div className='d-flex'>
        <h4>Size</h4>
        <select
        className="form-select"
        value={selectedSize}
        onChange={(e) => setSelectedSize(e.target.value)}
      >
        <option value="">Select Size</option>

        {details.size.map((sz) => (
          <option key={sz} value={sz}>
            {sz}
          </option>
        ))}
      </select>
      </div>
          <a href="" style={{color:"black",fontSize:"20px"}}>Find your size</a>
      <div className='d-flex gap-2 my-3'>
      {
        Object.values(details.colors).map((image)=>(
          <div key={image}>
            <img  src={image} alt="images" 
            style={{
          width: '60px',
          cursor: 'pointer',
          border: mainImage === image
            ? '2px solid black'
            : '1px solid #ccc'
        }}
        onClick={() => setMainImage(image)}
            />
          </div>
        ))
      }
      </div>
      <div>
      <button className='btn btn-light border-dark my-2' style={{width:"250px"}} 
      onClick={()=>addToCart(details)}
      >Add to cart</button><br />
      <button className='btn btn-primary border-dark my-2' style={{width:"250px"}}>BUY NOW</button>
      </div>
      </div>
    </div>
    <div>
      <Footer/>
    </div>
    </>
  );

}

export default Shoedetails;
