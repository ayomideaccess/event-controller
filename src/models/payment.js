import mongoose, { Schema } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import validator from 'validator';
const { isEmail } = validator;

const paymentSchema = new Schema({
    attendee:{
        name:{
            type: String,
            required: true,
            trim: true
        },
        email:{
            type: String,
            required: true,
            validate: {
                validator: isEmail,
                message: "Please, provide a valid email"
            }
        },
        phone:{
            type: String,
            required: true
        }
    },
    event:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    ticketType:{
        type: String,
        enum: ['Standard','Premium','VVIP'],
        required: true
    },
    quantity:{
        type: Number,
        required: true,
        min: 1
    },
    price:{
        type: Number,
        required: true
    },
    totalPrice:{
        type: Number,
        required: true
    },
    paymentStatus:{
        type: String,
        enum: ['pending','completed','failed'],
        default: 'pending'
    },
    reference: {
        type: String,
        default: ()=> `REF-${uuidv4().split('-')[0].toUpperCase()}`,
        unique: true
    }
});

const Payment = mongoose.model("Payment",paymentSchema);
export default Payment;
    