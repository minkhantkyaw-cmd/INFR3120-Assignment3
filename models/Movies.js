//defines the basic structure of a movie document stored in MongoDB"

const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema(
    {
        //movie title
        title:{
            type: String,
            required: [true, 'Title is required'],
            trim: true
        },
        //director's name 
        director:{
            type: String,
            trim: true,
        },
        //genre ; must be one of these options 
        genre:{
            type: String,
            enum: ['Drama', 'Asian', 'Western', 'Horror', 'Comedy', 'Kids', 'Others'],
            default: 'Others'
        },

        //released year
        year:{
            type: Number,

        },
        
        //rating; from 1 to 5 
        rating:{
            type: Number,
            min:[1, 'Rating must be at least 1'],
            max:[5, 'Rating cannot be more than 5']
        },

        //watched or not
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