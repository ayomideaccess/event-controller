import mongoose, { Schema } from 'mongoose';
import event from './event';
import { type } from 'node:os';

const nomineeSchema = new Schema({
    name:{
        type: String,
        required: true
    },
    event:{
        ref: 'Event'
    },
    category:{ // best artist, best dressed,etc
        type: String,
        required: true 
    },
    Image:{
        type:String
    },
    voteCount:{
        type: Number,
        default: 0
    }
})

const Nominee = mongoose.model("Nominee", nomineeSchema);
export default Nominee;