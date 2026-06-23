//^ get [find] & post [create]

import connectDB from "@/lib/mongodb";
import User from "@/models/user";

export default async function handles(req,res) {
    await connectDB()

    if(req.method === 'GET'){
        const users = await User.find()
        return res.status(200).json(users)
    }
    
}