import mongoose, { trusted } from "mongoose";

const urlSchema = mongoose.Schema({
    code: {
        type: String,
        require: true
    },
    longUrl: {
        type: String,
        require: true
    },
    shortUrl: {
        type: String,
        require: true
    },
    click: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const URL = mongoose.model("URL", urlSchema);

export default URL;