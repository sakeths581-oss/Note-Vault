const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://saketh_db_user:Saketh34@cluster0.ispp3if.mongodb.net/notesdb?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("Error:", err);
});