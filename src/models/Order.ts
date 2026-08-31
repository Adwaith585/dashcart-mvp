import mongoose, { Document, Model, Schema } from "mongoose";

export interface IOrder extends Document {
    clerkUserId: string;
    products: {
        productId: mongoose.Types.ObjectId;
        quantity: number;
        price: number;
    }[];
    totalAmount: number;
    stripeSessionId: string;
    status: "pending" | "paid" | "shipped" | "delivered";
    shippingAddress?: {
        line1: string;
        city: string;
        postal_code: string;
        country: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
    {
        clerkUserId: { type: String, required: true },
        products: [
            {
                productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
                quantity: { type: Number, required: true, default: 1 },
                price: { type: Number, required: true },
            },
        ],
        totalAmount: { type: Number, required: true },
        stripeSessionId: { type: String },
        status: {
            type: String,
            enum: ["pending", "paid", "shipped", "delivered"],
            default: "pending"
        },
        shippingAddress: {
            line1: String,
            city: String,
            postal_code: String,
            country: String,
        },
    },
    { timestamps: true }
);

export const Order: Model<IOrder> =
    mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
