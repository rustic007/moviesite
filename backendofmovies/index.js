import app from "./server.js";
import mongodb from "mongodb"
import dotenv from "dotenv"
import ReviewsDAO from "./dao/reviewDAO.js";
dotenv.config()

const MongoClient = mongodb.MongoClient
const uri = process.env.CONNECTION_STRING 
const port = process.env.PORT || 8000

MongoClient.connect(
    uri,
    {
        maxPoolSize: 50,
        wtimeoutMS:2500,
        //useNewUrlParser: true
    })
    .catch(err => {
      console.error(err.stack)
      process.exit(1)
    })
    .then(async client => {
        await ReviewsDAO.injectDB(client)
        app.listen(port, () => {
            console.log(`The port is running on: ${port}`)
        })
    }
) 