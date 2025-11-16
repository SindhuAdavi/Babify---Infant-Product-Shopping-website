import React,{createContext,useState,useEffect} from "react";
export const ShopContext = createContext(null);
const getDefaultCart = () =>{
    let cart={};
    for(let index=0;index< 300+1;index++){
        cart[index]=0;
    }
    return cart;
}


const ShopContextProvider = (props) => {

    const [all_product,setAll_Product] = useState([]);

    const [cartItems,setCartItems]=useState(getDefaultCart());
    useEffect(() => {
        // Fetching all products
        fetch('http://localhost:4000/allproducts')
            .then((response) => response.json())
            .then((data) => setAll_Product(data));
    
        // Restoring cart from database if user is authenticated
        if (localStorage.getItem('auth-token')) {
            fetch('http://localhost:4000/getcart', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'auth-token': `${localStorage.getItem('auth-token')}`,
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => response.json())
            .then((data) => {
                console.log('Restored Cart Data:', data);  // Check this log to verify cart is restored
                setCartItems(data);  // Set restored cart data from backend
            })
            .catch((err) => console.error("Error fetching cart:", err));
        }
    }, []);

    

    const addToCart=(itemId) =>{
        setCartItems((prev=>({...prev,[itemId]:prev[itemId]+1})));
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',

                },
                body:JSON.stringify({"itemId":itemId}),
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data));
        
        }
    }

    // const removeFromCart=(itemId) =>{
    //     setCartItems((prev=>({...prev,[itemId]:prev[itemId]-1})));
    //     if (localStorage.getItem('auth-token')) {
    //         fetch('http://localhost:4000/removefromcart',{
    //             method:'POST',
    //             headers:{
    //                 Accept:'application/form-data',
    //                 'auth-token':`${localStorage.getItem('auth-token')}`,
    //                 'Content-Type':'application/json',

    //             },
    //             body:JSON.stringify({"itemId":itemId}),
    //         })
    //         .then((response)=>response.json())
    //         .then((data)=>console.log(data));
    //     }
    // }

    const removeFromCart = (itemId) => {
        setCartItems((prev => {
            const newCart = { ...prev };
            if (newCart[itemId] > 0) {
                newCart[itemId] -= 1;
    
                // Remove from backend if authenticated
                if (localStorage.getItem('auth-token')) {
                    fetch('http://localhost:4000/removefromcart', {
                        method: 'POST',
                        headers: {
                            Accept: 'application/json',
                            'auth-token': `${localStorage.getItem('auth-token')}`,
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ itemId }),
                    })
                    .then((response) => response.json())
                    .then((data) => {
                        console.log("Updated cart after removal:", data);
                        setCartItems(data);  // Update the frontend cart with the data returned by the server
                    })
                    .catch((err) => console.error("Error removing item from cart:", err));
                }
            }
            return newCart;
        }));
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                const itemID = Number(item);
                const itemInfo = all_product.find((product) => product.id === itemID);
                
                if (itemInfo) {
                    totalAmount += itemInfo.new_price * cartItems[item];
                }
            }
        }
        return totalAmount;
    }

    const getTotalCartItems =() =>{
        let totalItem=0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                totalItem+=cartItems[item];
            }
        }
        return totalItem;
    }

    const logout = () => {
        localStorage.removeItem('auth-token');
        setCartItems(getDefaultCart());  // Reset cart on logout
    };

    const contextValue = {getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};
    
    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;