
import React, {  createContext, useState ,useEffect} from 'react';


export const CartContext = createContext({})




export default function CartProvider ({children})   {

    const [cartItems,setCartItems]= useState([])
   
useEffect(()=>{
    const savedCart = localStorage.getItem ("cartItems")
    if (savedCart) {
       setCartItems(JSON.parse(savedCart)) 
    }
},[])

    useEffect(()=>{
        localStorage.setItem('cartItems',JSON.stringify(cartItems))
    },[cartItems])
   


    //  const addToCart = (product) => {
    //     setCartItems((prevCart) => {
    //       const existingProduct = prevCart.find((item) => item.id === product.id);
    //       if (existingProduct) {
    //         return prevCart.map((item) =>
    //           item.id === product.id
    //             ? { ...item, quantity: item.quantity + 1 }
    //             : item
    //         );
    //       } else {
    //         return [...prevCart, { ...product, quantity: 1 }];
    //       }
    //     });
    //   };

    const addToCart = (item)=>{
        setCartItems((prevItems) => [...prevItems , item])
    }

   

    return (
        <div>
            <CartContext.Provider value={{cartItems ,addToCart}}>
                 {children}
            </CartContext.Provider>
        </div>
    );
}


