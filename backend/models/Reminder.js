import mongoose from 'mongoose';

const ReminderSchema = new mongoose.Schema({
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
})


const Reminder = mongoose.model("Reminder", ReminderSchema);

export default Reminder;