import mongoose from "mongoose";
const MongoConnection = async (URI) => {
    try {
        await mongoose.connect(URI);
        console.log("Database connected Successfully");
    }
    catch (err) {
        console.log("Can't connect to mongoDB server", err);
    }
};
export default MongoConnection;
//# sourceMappingURL=db.js.map