import mongoose, { Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";
import validator from 'validator';
const { isEmail } = validator;

const ticketSchema = new Schema({
    event:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Event',
        required: true
    },
    attendee:{
        name:{
            type: String,
            required: true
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
    payment:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Payment',
        required: true
    },
    ticketType:{
        type: String,
        enum: ['Standard','Premium','VVIP'],
        required: true
    },
    ticketID:{
        type: String,
        default: ()=> `TICKET-${uuidv4().split('-')[0].toUpperCase()}`,
        unique: true
    },
    qrCode:{
        type: String,
        required: true
    },
    isUsed:{
        type: Boolean,
        default: false
    }
}, {timestamps: true});

const Ticket = mongoose.model("Ticket", ticketSchema);
export default Ticket;