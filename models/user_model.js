import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  // password: {
  //   type: String,
  //   required: true,
  //   minlength: 6
  // },
  // roll_no: {
  //   type: String,
  //   required: true,
  //   unique: true,
  //   trim: true
  // },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  // college: {
  //   type: String,
  //   required: true,
  //   trim: true
  // },
  // year: {
  //   type: Number,
  //   required: true,
  //   min: 1900,
  //   max: 2100
  // },
  // department: {
  //   type: String,
  //   required: true,
  //   trim: true
  // }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);

export default User;