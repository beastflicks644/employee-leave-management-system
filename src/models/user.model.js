import mongoose from "mongoose"
import bcrypt from "bcrypt";
const userSchema=new mongoose.Schema(
    {
        username:{
            type:String,
            required: true,
            unique:true        
        },
        email:{
            type:String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        role: {
            type: String,
            required: true,
            trim: true,
            enum: ["Admin", "Manager", "Employee"]
        }
    }
)


// userSchema.pre("save", async function (next) {
//     console.log("pre middleware of user schema")
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   console.log("Password encrypted")
//   next();
// });

const User=mongoose.model("User",userSchema)
export default User