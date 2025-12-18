import express from 'express'
import { getProducts } from './api/products.js';
import Redis from 'ioredis'
const app = express();


export const redis = new Redis({
         host: "redis-12574.c301.ap-south-1-1.ec2.cloud.redislabs.com",
         port:125,
         password:"luuqowNUKrPlrxoQijQRMr54p"
})
redis.on("connect",()=>{
    console.log("Redis connected successfully");
});

// UXAB start FTB last
//  74 last

app.get("/",(req,res) => {
    res.send("helloe worlld");
});

app.get("/product",async (req,res)=>{
    const isExist = await redis.exists("products");
    if(isExist)
    {
        console.log("data from cache")
        const products = await redis.get("products");
        return res.json({
            products: JSON.parse(products),
        })
    }
    const products = await getProducts();
    await redis.setex("products",30, JSON.stringify(products.products));
    res.json({
        products,
    })
});

app.listen(3000,() => {
    console.log("server run at port 3000")
})