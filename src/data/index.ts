export type Food={id:string;name:string;restaurant:string;price:number;rating:number;time:string;category:string;image:string;description:string};
export const foods:Food[]=[
{id:'f1',name:'Smash Beef Burger',restaurant:'Burger Society',price:249,rating:4.9,time:'20-30 min',category:'Burgers',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85',description:'Double smashed patties, cheddar, caramelized onions and our signature sauce.'},
{id:'f2',name:'Margherita Pizza',restaurant:'Pizzeria Roma',price:349,rating:4.8,time:'25-35 min',category:'Pizza',image:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85',description:'Stone-baked crust, rich tomato, fresh basil and creamy mozzarella.'},
{id:'f3',name:'Chicken Biryani',restaurant:'Spice Route',price:299,rating:4.9,time:'30-40 min',category:'Biryani',image:'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&q=85',description:'Fragrant basmati rice with aromatic spices and tender chicken.'},
{id:'f4',name:'Garden Fresh Bowl',restaurant:'Green Kitchen',price:229,rating:4.7,time:'15-25 min',category:'Healthy',image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=85',description:'Fresh seasonal greens, crunchy vegetables and vibrant house dressing.'},
{id:'f5',name:'Chocolate Pancakes',restaurant:'Morning Club',price:219,rating:4.8,time:'20-30 min',category:'Desserts',image:'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=85',description:'Fluffy pancakes topped with chocolate drizzle and seasonal fruit.'},
{id:'f6',name:'Crispy Fried Chicken',restaurant:'Chick & Co',price:279,rating:4.7,time:'25-35 min',category:'Chicken',image:'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=85',description:'Golden crispy chicken with bold seasoning and a spicy dip.'}
];
export const categories=[{name:'All',icon:'🍽️'},{name:'Burgers',icon:'🍔'},{name:'Pizza',icon:'🍕'},{name:'Biryani',icon:'🍚'},{name:'Healthy',icon:'🥗'},{name:'Desserts',icon:'🍰'},{name:'Chicken',icon:'🍗'}];
export type Order={id:string;items:{food:Food;quantity:number}[];total:number;date:string;status:'Preparing'|'On the way'|'Delivered'};
export const money=(v:number)=>'₹'+v.toLocaleString('en-IN');
