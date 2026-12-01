import mongoose from 'mongoose'
  
  const Schema = new mongoose.Schema({
    rank: { type: String, required: true },
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    model: { type: String, required: true },
    serialModel: { type: String, required: true },
    coaxial: { type: String, required: true },
    fastCharge: { type: String, required: true },
    serialFastCharge: { type: String, required: true }
  },{
    versionKey:false
  });

export default Schema