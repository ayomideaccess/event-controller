import mongoose, { Schema } from 'mongoose';
import { type } from 'node:os';
import validator from 'validator';
import bcrypt from 'bcrypt';
const { isEmail } = validator;

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: isEmail,
            message: "Please, provide a valid email"
        }
    },
    password:{
        type: String,
        required: true,
        minLength: 4,
        maxLength: 10
    },
    role:{
        type: String,
        enum: ['organizer','admin'],
        default: 'organizer'
    }
}, {timestamps: true});

userSchema.pre('save',async function(next){
    if(!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;