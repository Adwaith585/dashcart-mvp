import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProduct extends Document {
    title: string;
    description: string;
    price: number;
    image: string;
    category: string;
    inStock: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, required: true },
        category: { type: String, required: true },
        inStock: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export const Product: Model<IProduct> =
    mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
