import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description : {
        type: String,
        required: false,
        trim: true
    },
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        trim: true
    }
}, {timestamps: true})

const Notification = mongoose.model("Notification", NotificationSchema);

export default Notification;