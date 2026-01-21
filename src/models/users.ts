import mongoose, {Document, Schema} from "mongoose";

export interface user_type extends Document {
    name: string,
    email: string,
    password: string
}

const user_schema: Schema<user_type> = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        unique: true,
        require: true
    },
    password: {
        type: String,
        require: true
    }
});

const User = mongoose.model<user_type>('User', user_schema);

export default User;