/* ======================================
   WISDOM GADGETS - ABOUT & CONTACT PAGE
====================================== */

const reviewForm = document.getElementById("reviewForm");
const reviewsGrid = document.getElementById("reviewsGrid");
const averageRating = document.getElementById("averageRating");
const averageStars = document.getElementById("averageStars");
const reviewTotal = document.getElementById("reviewTotal");
const reviewNotice = document.getElementById("reviewNotice");

const STORAGE_KEY = "wisdomGadgetsCustomerReviews";

// Read saved reviews from this browser
function getReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

// Save reviews
function saveReviews(reviews) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    return true;
  } catch (error) {
    return false;
  }
}

// Create star rating
function createStars(rating) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  return "★".repeat(value) + "☆".repeat(5 - value);
}

// Safely create text elements
function makeElement(tag, className, content) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  element.textContent = content;

  return element;
}

// Display customer reviews
function displayReviews() {
  const reviews = getReviews();

  reviewsGrid.replaceChildren();

  if (reviews.length === 0) {
    const empty = makeElement("div", "review-empty", "");
    empty.style.gridColumn = "1 / -1";

    empty.append(
      makeElement("span", "", "☆"),
      makeElement("h3", "", "Your experience matters!"),
      makeElement(
        "p",
        "",
        "Be one of the first customers to share a review."
      )
    );

    reviewsGrid.appendChild(empty);

    averageRating.textContent = "—";
    averageStars.textContent = "☆☆☆☆☆";
    reviewTotal.textContent = "No reviews yet";

    return;
  }

  const totalRating = reviews.reduce(
    (total, review) => total + Number(review.rating),
    0
  );

  const average = totalRating / reviews.length;

  averageRating.textContent = average.toFixed(1);
  averageStars.textContent = createStars(Math.round(average));

  reviewTotal.textContent =
    `${reviews.length} customer review${reviews.length === 1 ? "" : "s"}`;

  // Show newest reviews first
  [...reviews].reverse().forEach(review => {
    const card = makeElement("article", "review-card", "");

    const stars = makeElement(
      "div",
      "stars",
      createStars(review.rating)
    );

    const message = makeElement(
      "p",
      "",
      review.message
    );

    const name = makeElement(
      "h3",
      "",
      review.name
    );

    const date = makeElement(
      "small",
      "",
      review.date || "Customer review"
    );

    card.append(stars, message, name, date);
    reviewsGrid.appendChild(card);
  });
}

// Handle customer review submission
reviewForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("reviewName").value.trim();
  const rating = Number(document.getElementById("reviewRating").value);
  const message = document.getElementById("reviewMessage").value.trim();

  if (!name || !message || !Number.isInteger(rating) ||
      rating < 1 || rating > 5) {
    reviewNotice.textContent = "Please complete all fields and select a rating.";
    return;
  }

  const reviews = getReviews();

  const newReview = {
    name: name,
    rating: rating,
    message: message,
    date: new Date().toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric"
    })
  };

  reviews.push(newReview);

  if (!saveReviews(reviews)) {
    reviewNotice.textContent =
      "Unable to save this review in your browser. Please try again.";
    return;
  }

  displayReviews();
  reviewForm.reset();

  reviewNotice.textContent =
    "Thank you for sharing your experience with WISDOM GADGETS!";

  document.getElementById("reviews").scrollIntoView({
    behavior: "smooth"
  });
});

// Initial page setup
displayReviews();