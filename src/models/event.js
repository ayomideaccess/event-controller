import mongoose, { Schema } from 'mongoose';
import { type } from 'node:os';
import { title } from 'node:process';

const eventSchema = new Schema({
    title:{
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category:{
        type: String,
        enum: ['concert','church','campus','conference','festival','sports','other'],
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    timeStart: {
        type: Date,
        required: true
    },
    timeEnd:{
        type: Date,
        required: true
    },
    location:{
        type: String,
        required: true
    },
    banner:{
        type: String
    },
    ticketTypes:{
        type:{
            type: String,
            enum: [ 'Standard','Premium','VVIP'],
            required: true
        },
        price:{
            type: Number,
            required: true
        },
        capacity:{
            type: Number,
            required: true
        },
        ticketsSold:{
            type: Number,
            required: true
        }
    },
    organizer: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['upcoming', 'ongoing', 'past'],
        default: 'upcoming'
    },
    hasVoting: {
        type: Boolean,
        default: false
    }
}, { timestamps: true})

export default mongoose.model('Event', eventSchema)