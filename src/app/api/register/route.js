import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from 'bcrypt';
import { getCoordinates } from "@/lib/geocoding";

export async function POST(req){
    try{
        const {name, email, password, role, address} = await req.json();
        await connectDB();
        console.log('req is comming');
        
       const isAlreadyUser = await User.findOne({ email });
    if (isAlreadyUser) {
       return Response.json({success : false, message: "User Already Registered "});
    }
        const hashedPassword = await bcrypt.hash(password, 10);

        const coords = await getCoordinates(address);
        const user = new User({
            name,
            email,
            location: {
            address,
            lat: coords?.lat || null,
            lng: coords?.lng || null,
            },
            password: hashedPassword,
            role,
            
        });

        await user.save();
        
        return Response.json({success : true, message: "User registered successfully"}, {status: 201});
    }
    catch(err){
        return new Response(JSON.stringify({error: "Invalid request"}), {status: 400});
    }
}