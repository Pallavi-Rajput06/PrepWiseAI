const mongoose= require("mongoose")


const connectDB = async() => {
	try {
		if (!process.env.mongo_uri) {
			console.error("ERROR: mongo_uri is not defined in .env file");
			return;
		}
		let res = await mongoose.connect(process.env.mongo_uri)

		if (res){
			console.log("✅ MongoDB connected successfully")
		} 
 
	} catch (error) {
			console.error("❌ Error in connecting MongoDB:", error.message)
	}
}

module.exports = connectDB