const url = new URL(location.href)
const movieId = url.searchParams.get("id")
const movieTitle = url.searchParams.get("title")

const APILINK = 'http://localhost:5001/api/reviews/'

const main = document.getElementById("section")
const title = document.getElementById("title")
const reviewForm = document.getElementById("reviewForm")

title.innerText = movieTitle

returnReviews(APILINK);

// Add review form handler
reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const user = document.getElementById("userInput").value;
    const review = document.getElementById("reviewInput").value;
    
    fetch(APILINK + "new", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            movieId: movieId,
            user: user,
            review: review
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        // Clear form
        document.getElementById("userInput").value = "";
        document.getElementById("reviewInput").value = "";
        // Refresh reviews
        main.innerHTML = "";
        returnReviews(APILINK);
    })
    .catch(err => console.error(err));
});

function returnReviews(url){
    fetch(url + "movie/" + movieId).then(res => res.json())
    .then(function(data) {
        console.log(data);
        if (data.length === 0) {
            main.innerHTML = '<p style="padding: 20px;">No reviews yet. Be the first to review!</p>';
            return;
        }
        
        // Create a single row for all reviews
        const div_row = document.createElement('div');
        div_row.setAttribute('class', 'row');
        
        data.forEach(review => {
            const div_column = document.createElement('div');
            div_column.setAttribute('class', 'column');
            div_column.innerHTML = `
                <div class="card" id="${review._id}">
                    <p><strong>Review: </strong>${review.review}</p>
                    <p><strong>User: </strong>${review.user}</p>
                    <p><a href="#" onclick="editReview('${review._id}', '${review.review}', '${review.user}')">✏️</a> <a href="#" onclick="deleteReview('${review._id}')">🗑️</a></p>
                </div>
            `;
            div_row.appendChild(div_column);
        });
        
        main.appendChild(div_row);
    })
    .catch(err => {
        console.error(err);
        main.innerHTML = '<p style="padding: 20px;">Error loading reviews.</p>';
    });
}

function deleteReview(id) {
    fetch(APILINK + id, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        main.innerHTML = "";
        returnReviews(APILINK);
    });
}

function editReview(id, currentReview, currentUser) {
    const newReview = prompt("Edit review:", currentReview);
    if (newReview) {
        fetch(APILINK + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user: currentUser,
                review: newReview
            })
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            main.innerHTML = "";
            returnReviews(APILINK);
        });
    }
}

