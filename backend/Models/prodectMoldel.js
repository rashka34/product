const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  desc: { type: String, required: true },
  quantity: { type: Number, required: true },
  prImage: { type: String, required: true },
  status: { type: String, enum: ["Available", "Out of stock"], default: "Available" },
}, { timestamps: true });

productSchema.pre("updateOne", function(next){
  const update = this.getUpdate()

    const quantity = update.$set?.quantity

    if(quantity !== undefined){
      update.$set.status = quantity > 0 ? "Available" : "Out of stock"

    }
    next()
});



module.exports = mongoose.model("Product", productSchema);
