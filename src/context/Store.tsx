import React,{createContext,useContext,useMemo,useState} from 'react';
import {Food,Order} from '../data';
type CartItem={food:Food;quantity:number};
type Store={cart:CartItem[];orders:Order[];favorites:string[];loggedIn:boolean;setLoggedIn:(v:boolean)=>void;add:(food:Food)=>void;decrement:(id:string)=>void;remove:(id:string)=>void;clear:()=>void;toggleFavorite:(id:string)=>void;placeOrder:()=>Order|null;cartCount:number;subtotal:number};
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [cart,setCart]=useState<CartItem[]>([]);const [orders,setOrders]=useState<Order[]>([]);const [favorites,setFavorites]=useState<string[]>([]);const [loggedIn,setLoggedIn]=useState(false);
 const add=(food:Food)=>setCart(prev=>{const match=prev.find(x=>x.food.id===food.id);return match?prev.map(x=>x.food.id===food.id?{...x,quantity:x.quantity+1}:x):[...prev,{food,quantity:1}]});
 const decrement=(id:string)=>setCart(prev=>prev.map(x=>x.food.id===id?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0));
 const remove=(id:string)=>setCart(prev=>prev.filter(x=>x.food.id!==id));
 const clear=()=>setCart([]);const toggleFavorite=(id:string)=>setFavorites(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
 const subtotal=cart.reduce((s,x)=>s+x.food.price*x.quantity,0);const cartCount=cart.reduce((s,x)=>s+x.quantity,0);
 const placeOrder=()=>{if(!cart.length)return null;const order:Order={id:'CAT'+Math.floor(Date.now()/1000),items:cart.map(x=>({...x})),total:subtotal+35,date:new Date().toISOString(),status:'Preparing'};setOrders(p=>[order,...p]);setCart([]);return order};
 const value=useMemo(()=>({cart,orders,favorites,loggedIn,setLoggedIn,add,decrement,remove,clear,toggleFavorite,placeOrder,cartCount,subtotal}),[cart,orders,favorites,loggedIn,subtotal,cartCount]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('StoreProvider missing');return value}
