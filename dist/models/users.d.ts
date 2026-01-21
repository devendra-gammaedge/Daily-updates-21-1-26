import mongoose, { Document } from "mongoose";
export interface user_type extends Document {
    name: string;
    email: string;
    password: string;
}
declare const User: mongoose.Model<user_type, {}, {}, {}, mongoose.Document<unknown, {}, user_type, {}, mongoose.DefaultSchemaOptions> & user_type & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, user_type>;
export default User;
//# sourceMappingURL=users.d.ts.map