/*
  MOVIE / TV SHOW SEARCH APP

  This app uses the TVmaze API to:
  1. Search for movies and TV shows
  2. Display results
  3. Save recent searches in localStorage
*/


/*
  Select HTML elements
*/

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const message = document.querySelector("#message");
const results = document.querySelector("#results");
const searchHistory = document.querySelector("#searchHistory");


/*
  Listen for the form submit event.

  When the user clicks the Search button,
  handleSearch() will run.
*/

searchForm.addEventListener("submit", handleSearch);


/*
  Handle the search form
*/

async function handleSearch(event) {
  /*
    Prevent the browser from refreshing the page.
  */

  event.preventDefault();


  /*
    Get the text entered by the user.

    trim() removes extra spaces from
    the beginning and end.
  */

  const searchTerm = searchInput.value.trim();


  /*
    Check if the input is empty.

    We check this before saving the search.
  */

  if (searchTerm === "") {
    showError("Please enter a movie or show name.");
    return;
  }


  /*
    Save the valid search in localStorage.
  */

  saveSearch(searchTerm);


  /*
    Update the visible search-history buttons.
  */

  displaySearchHistory();


  /*
    Show a loading message.
  */

  showMessage("Searching...");


  /*
    Remove previous search results.
  */

  results.innerHTML = "";


  try {
    /*
      Send the search term to the API.

      await waits for the API response.
    */

    const shows = await searchShows(searchTerm);


    /*
      If the API returns an empty array,
      no results were found.
    */

    if (shows.length === 0) {
      showError("No results found.");
      return;
    }


    /*
      Display the results on the page.
    */

    displayShows(shows);


    /*
      Clear the loading message after success.
    */

    message.textContent = "";
  } catch (error) {
    /*
      Display a friendly error message.
    */

    showError(error.message);


    /*
      Display the complete error in
      the browser developer console.
    */

    console.error(error);
  }
}


/*
  Search the TVmaze API
*/

async function searchShows(searchTerm) {
  /*
    Convert the user's input into a safe URL value.

    For example:
    "The Office"
    becomes a URL-safe search value.
  */

  const encodedSearchTerm =
    encodeURIComponent(searchTerm);


  /*
    Build the API URL.

    The API uses:
    /search/shows for searching
    ?q= for the search query
  */

  const url =
    `https://api.tvmaze.com/search/shows?q=${encodedSearchTerm}`;


  /*
    fetch() sends a GET request by default.

    GET means we want to retrieve data.
  */

  const response = await fetch(url);


  /*
    Check whether the request was successful.

    fetch() does not automatically throw an error
    for statuses such as 404 or 500.
  */

  if (!response.ok) {
    throw new Error("Could not retrieve search results.");
  }


  /*
    Convert the JSON response into JavaScript data.
  */

  const data = await response.json();


  /*
    Return the data to handleSearch().
  */

  return data;
}


/*
  Display all search results
*/

function displayShows(searchResults) {
  /*
    Clear old results before adding new cards.
  */

  results.innerHTML = "";


  /*
    Create one card for each search result.
  */

  searchResults.forEach((result) => {
    /*
      The actual show information
      is inside result.show.
    */

    const show = result.show;


    /*
      Create an article element
      for the result card.
    */

    const movieCard = document.createElement("article");


    /*
      Add the CSS class to the card.
    */

    movieCard.classList.add("movie-card");


    /*
      Some shows may not have an image.

      The ?. operator safely checks whether
      show.image exists.
    */

    const imageUrl =
      show.image?.medium ||
      "https://via.placeholder.com/300x400?text=No+Image";


    /*
      Convert the genres array into text.

      Example:
      ["Drama", "Action"]
      becomes:
      "Drama, Action"
    */

    const genres =
      show.genres.length > 0
        ? show.genres.join(", ")
        : "Genre not available";


    /*
      Some shows may not have a rating.
    */

    const rating =
      show.rating?.average || "Not rated";


    /*
      Some shows may not have a release date.
    */

    const releaseDate =
      show.premiered || "Release date unavailable";


    /*
      Some shows may not have a summary.
    */

    const summary =
      show.summary || "No description available.";


    /*
      Add the card content.

      The values inside ${} are inserted dynamically.
    */

    movieCard.innerHTML = `
      <img
        src="${imageUrl}"
        alt="${show.name} poster"
      />

      <div class="movie-info">
        <h2>${show.name}</h2>

        <p>
          <strong>Genre:</strong>
          ${genres}
        </p>

        <p class="rating">
          ⭐ Rating: ${rating}
        </p>

        <p>
          <strong>Released:</strong>
          ${releaseDate}
        </p>

        <p class="summary">
          ${cleanSummary(summary)}
        </p>
      </div>
    `;


    /*
      Add the completed card
      to the results section.
    */

    results.appendChild(movieCard);
  });
}


/*
  Remove HTML tags from the API summary
*/

function cleanSummary(summary) {
  /*
    Create a temporary div element.
  */

  const temporaryElement =
    document.createElement("div");


  /*
    Put the API summary inside the div.
  */

  temporaryElement.innerHTML = summary;


  /*
    Return only readable text.
  */

  return (
    temporaryElement.textContent ||
    "No description available."
  );
}


/*
  Save a search term in localStorage
*/

function saveSearch(searchTerm) {
  /*
    Get old searches from localStorage.

    If no searches exist yet,
    use an empty array.
  */

  const oldSearches =
    JSON.parse(
      localStorage.getItem("movieSearches")
    ) || [];


  /*
    Remove duplicate searches.

    toLowerCase() makes the comparison
    ignore capital letters.
  */

  const updatedSearches =
    oldSearches.filter((search) => {
      return (
        search.toLowerCase() !==
        searchTerm.toLowerCase()
      );
    });


  /*
    Add the newest search to the beginning.
  */

  updatedSearches.unshift(searchTerm);


  /*
    Keep only the five most recent searches.
  */

  const limitedSearches =
    updatedSearches.slice(0, 5);


  /*
    Convert the array into JSON text
    and save it in localStorage.
  */

  localStorage.setItem(
    "movieSearches",
    JSON.stringify(limitedSearches)
  );
}


/*
  Display recent searches
*/

function displaySearchHistory() {
  /*
    Get saved searches from localStorage.

    If there are no searches,
    use an empty array.
  */

  const savedSearches =
    JSON.parse(
      localStorage.getItem("movieSearches")
    ) || [];


  /*
    Remove old history buttons.
  */

  searchHistory.innerHTML = "";


  /*
    Create one button for each saved search.
  */

  savedSearches.forEach((search) => {
    /*
      Create a button.
    */

    const searchButton =
      document.createElement("button");


    /*
      Put the search text inside the button.
    */

    searchButton.textContent = search;


    /*
      Add a click event to the button.

      Clicking the button searches again
      for that saved term.
    */

    searchButton.addEventListener("click", () => {
      searchInput.value = search;

      /*
        Submit the form programmatically.
      */

      searchForm.requestSubmit();
    });


    /*
      Add the button to the page.
    */

    searchHistory.appendChild(searchButton);
  });
}


/*
  Show a normal message
*/

function showMessage(text) {
  message.textContent = text;
  message.style.color = "#cbd5e1";
}


/*
  Show an error message
*/

function showError(text) {
  message.textContent = text;
  message.style.color = "#f87171";
}


/*
  Display saved searches when
  the page first opens.
*/

displaySearchHistory();