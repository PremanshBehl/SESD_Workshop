import mongoose, { Document, Schema } from 'mongoose';

export interface IStudent extends Document {
    name: string;
    email: string;
    age: number;
    course: string;
    grade?: string;
    enrollmentDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

const studentSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        age: {
            type: Number,
            required: true,
            min: 0,
        },
        course: {
            type: String,
            required: true,
            trim: true,
        },
        grade: {
            type: String,
            uppercase: true,
        },
        enrollmentDate: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

export default mongoose.model<IStudent>('Student', studentSchema);
