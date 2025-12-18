

export const getProducts = () => 
   new Promise((res,rej) => {
    setTimeout(()=>{
       res({
        products:[
            {
                id:1,
                name:"seva masala",
                price: 1000,
            },
        ],
       });
    },5000);
   });