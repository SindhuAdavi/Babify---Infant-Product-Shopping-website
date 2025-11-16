import React, { useEffect, useState } from "react";
import './ListProduct.css';
import remove_icon from '../../assets/img/remove.jpg'
const ListProduct = () =>
{

  const [allproducts,setAllProducts] = useState([]);
  // const fetchInfo = async()=>{
  //   await fetch('http://localhost:4000/allproducts')
  //   .then((res) => res.json())
  //   .then((data)=>{setAllProducts(data)});

  // }

  const fetchInfo = async () => {
    try {
      const response = await fetch('http://localhost:4000/allproducts');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setAllProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  useEffect(()=>{
    fetchInfo();
  },[]);

  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
          Accept:'application/json',
          'Content-Type':'application/json',
      },
      body:JSON.stringify({id:id}),
    })
    await fetchInfo();
  }

  // const testFetch = async () => {
  //   try {
  //     const response = await fetch('http://localhost:4000/allproducts');
  //     if (!response.ok) throw new Error('Network response was not ok');
  //     const data = await response.json();
  //     console.log('Test Fetch Data:', data);
  //   } catch (error) {
  //     console.error('Test Fetch Error:', error);
  //   }
  // };
  
  // return (
  //   <div>
  //     <button onClick={testFetch}>Test Fetch</button>
  //   </div>
  // );

  return(
    <div className="list-product">
        <h1>All Products</h1>
        <div className="listproduct-format-main">
          <p>Products</p>
          <p>Title</p>
          <p>Old Price</p>
          <p>New Price</p>
          <p>Category</p>
          <p>Remove</p>
        </div>
        <div className="listproduct-allproducts">
          <hr />
          {/* {allproducts.map((product,index)=>{
            return <>
            <div key={index} className="listproduct-format-main listproduct-format"> */}
          {/* {allproducts.map((product) => {
            return <>
            <div key={product.id} className="listproduct-format-main listproduct-format">  
                  <img src={product.image} alt="" className="listproduct-product-icon" />
                  <p>{product.name}</p>
                  <p>&#8377;{product.old_price}</p>
                  <p>&#8377;{product.new_price}</p>
                  <p>{product.category}</p>
                  <img onClick={()=>{remove_product(product.id)}} src={remove_icon} alt=""className="listproduct-remove-icon" />
            </div>
            <hr />
            </>
          })} */}
          {allproducts.map((product) => (
            <React.Fragment key={product.id}>
              <div className="listproduct-format-main listproduct-format">  
                <img src={product.image} alt="" className="listproduct-product-icon" />
                <p>{product.name}</p>
                <p>&#8377;{product.old_price}</p>
                <p>&#8377;{product.new_price}</p>
                <p>{product.category}</p>
                <img onClick={() => { remove_product(product.id) }} src={remove_icon} alt="" className="listproduct-remove-icon" />
              </div>
              <hr />
            </React.Fragment>
          ))}
        </div>
    </div>
  )
}

export default ListProduct