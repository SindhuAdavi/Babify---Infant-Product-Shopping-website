import React,{useEffect,useState} from "react"
import './Popular.css'
// import data_product from '../assets/data'
import Item from "../Item/Item"
const Popular=()=>{

    const [featuring,setFeaturing] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:4000/featuring")
        .then((response)=>response.json())
        .then((data)=>setFeaturing(data));
    },[])

    
    return(
        <div className="popular">
            <h1>Featuring Now!!</h1>
            <hr />
            <div className="popular-item">
                {featuring.map((item,i)=>{
                    return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
                })}
            </div>
        </div>
    )
}
export default Popular