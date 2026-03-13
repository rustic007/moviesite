import mongodb from "mongodb"
const ObjectId = mongodb.ObjectId

let reviews 

export default class ReviewsDAO {
    static async injectDB(conn){
        if (reviews) {
            return
        }
        try{
            reviews = await conn.db("reviews").collection("reviews")
        }catch (e){
            console.error(`Unable to establish collection handles in userDAO: ${e}`)
        }
    }

    static async addReview(movieId, user, review) {
        try {
            const reviewDoc = {
                movieId: movieId,
                user: user,
                review: review
            }

            return await reviews.insertOne(reviewDoc)
        }catch (e) {
            console.error(`Unable to post review: ${e}`)
            return { error: e}
        }
    }

    static async getReview(reviewId) {
        try {
            // Fix: Check if ID is valid to avoid BSONError logs
            if (!ObjectId.isValid(reviewId)) {
                return { error: "Invalid ID format" }
            }
            return await reviews.findOne({ _id: new ObjectId(reviewId) })
        } catch (e) {
            console.error(`Unable to get review: ${e}`)
            return { error: e }
        }
    }

    static async updateReview(reviewId, user, review) {
        console.log("rev", reviewId)
        try {
            // Fix: Check validity
            if (!ObjectId.isValid(reviewId)) {
                return { error: "Invalid ID format" }
            }
            const updateResponse = await reviews.updateOne(
                { _id: new ObjectId(reviewId) }, // Fix: Added 'new'
                { $set: { user: user, review: review } }
            )
      
            return updateResponse
        } catch (e) {
            console.error(`Unable to update review: ${e}`)
            return { error: e }
        }
    }

    static async deleteReview(reviewId) {
        try {
            // Fix: Check validity
            if (!ObjectId.isValid(reviewId)) {
                return { error: "Invalid ID format" }
            }
            const deleteResponse = await reviews.deleteOne({
                _id: new ObjectId(reviewId),
            })
      
            return deleteResponse
        } catch (e) {
            console.error(`Unable to delete review: ${e}`)
            return { error: e }
        }
    }

    static async getReviewsByMovieId(movieId) {
        try {
            const cursor = await reviews.find({ movieId: parseInt(movieId) })
            return cursor.toArray()
        } catch (e) {
            console.error(`Unable to get review: ${e}`)
            return { error: e }
        }
    }
}