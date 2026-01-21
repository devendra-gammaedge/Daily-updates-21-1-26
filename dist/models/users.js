import mongoose, { Document, Schema } from "mongoose";
const user_schema = new mongoose.Schema({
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
const User = mongoose.model('User', user_schema);
export default User;
//# sourceMappingURL=users.js.map