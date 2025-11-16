import React, {useContext} from "react"
import '../pages/CSS/shopcategory.css'
import { ShopContext } from "../Context/ShopContext"
import dropdown_icon from '../Components/assets/img/dropdown-arrow.png'
import Item from '../Components/Item/Item'

const Shopcategory=(props)=>{
    const {all_product} = useContext(ShopContext);


    return (
        <div>
            <img src={props.banner} alt="" className="banner" />
            <div className="shopcategory-indexSort">
                
                <div className="shopcategory-sort">
                    Sort By <img src={dropdown_icon} alt="" />

                </div>
            </div>
            <div className="shopcategory-products">
                {all_product.map((item,i)=>{
                    if (props.category===item.category){
                        return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
                    }
                    else{
                        return null;
                    }
                })}
            </div>
        </div>
        
    )
}
export default Shopcategory
