import mongoose from 'mongoose'; 

const TabSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        trim: true
    },
    url : {
        type: String,
        required: true,
        trim: true
    },
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    reason: {
        type: String,
        required: false,
        trim: true
    }
}, {timestamps: true})

const Tab = mongoose.model("Tab", TabSchema);

export default Tab