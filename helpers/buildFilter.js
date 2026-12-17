const Listings = require("../models/Listing")
const meetupSpots = require("../config/meetupSpots")
function buildFilter(query) {

    let filter = {
        status: {
            $in: ["pending", "available"]

        }
    }

    let q = query.q
    let postType = query.postType
    let category = query.category
    let condition = query.condition
    let neighborhood = typeof query.neighborhood === "string" ? query.neighborhood.trim().toLowerCase() : ""






    if (typeof q === "string" && q !== "") {
        let spCharacters = [
            ".", "*", "+", "?", "^", "$", "{", "}", "(", ")", "[", "]", "\\", "|"
        ]
        let search = ""

        for (let i = 0; i < q.length; i++) {
            if (spCharacters.includes(q[i])) {
                search += "\\" + q[i]
            }
            else {
                search += q[i]
            }
        }





        filter.title = {
            $regex: search,
            $options: "i"
        }
    }
    let thePostTypes = Listings.schema.path("postType").enumValues
    let theCategories = Listings.schema.path("category").enumValues
    let theConditions = Listings.schema.path("condition").enumValues

    if (thePostTypes.includes(postType)) {
        filter.postType = postType
    }

    if (theCategories.includes(category)) {
        filter.category = category

    }


    if (theConditions.includes(condition)) {

        filter.condition = condition
    }


    if (typeof neighborhood === "string" && neighborhood !== "") {
        let matchingMeetupSpots = []
        for (let i = 0; i < meetupSpots.length; i++) {
            if (meetupSpots[i].neighborhood === neighborhood) {
                matchingMeetupSpots.push(meetupSpots[i].key)
            }

        }

        filter.meetupSpot = { $in: matchingMeetupSpots }
    }

    return filter
}


module.exports = buildFilter