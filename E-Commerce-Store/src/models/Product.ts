import mongoose, { type Document, type Model, Schema } from "mongoose";

export interface IProduct {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  subcategory?: string;
  brand: string;
  image?: string;
  rating: number;
  reviewCount: number;
}

export interface IProductDocument extends IProduct, Document {
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProductDocument>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    category: {
      type: String,
      trim: true,
      default: "General",
    },
    subcategory: {
      type: String,
      trim: true,
      default: "general",
    },
    brand: {
      type: String,
      trim: true,
      default: "Store Brand",
    },
    image: {
      type: String,
      trim: true,
      default: "/images/logo.png",
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const ProductModel: Model<IProductDocument> =
  (mongoose.models.Product as Model<IProductDocument>) ||
  mongoose.model<IProductDocument>("Product", ProductSchema);

export default ProductModel;
