//defines the basic structure of a movie document stored in MongoDB"

const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: [true, 'Title is required'],
            trim: true
        },
        director:{
            type: String,
            trim: true,
        },
        genre:{
            type: String,
            enum: ['Drama', 'Asian', 'Western', 'Horror', 'Comedy', 'Kids', 'Others'],
            default: 'Others'
        },
        year:{
            type: Number,

        },
        rating:{
            type: Number,
            min:[1, 'Rating must be at least 1'],
            max:[5, 'Rating cannot be more than 5']
        },
        finished:{
            type:Boolean,
            default:false
        }
    },
    {
        timestamps: true
    }
);
//create the model
module.exports = mongoose.model('Movie', movieSchema);