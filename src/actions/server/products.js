"use server"

import { collections, dbConnect } from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';


export const getProducts = async() => {
    const products = await dbConnect(collections.products).find().toArray();
    console.log(products)
    return products.map(product => ({
    ...product,
    _id: product._id.toString(),
  }));
};

export const getSingleProduct = async (id) =>{
    if(id.length != 24){
        return {};
    }
    const query = { _id: new ObjectId(id)};
    const product = await dbConnect(collections.products).findOne(query);
    return {...product, _id:product._id.toString()} || {}
}