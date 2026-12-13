Movie and Show Search App

A responsive movie and TV show search application built with HTML, CSS, and JavaScript. The app uses the TVmaze REST API to search for shows and display information such as posters, genres, ratings, release dates, and summaries.

Features

•
Search for movies and TV shows by name

•
Display search results in responsive cards

•
Show poster images when available

•
Display genres, ratings, release dates, and summaries

•
Show a friendly message when no results are found

•
Display loading and error messages

•
Save the five most recent searches in browser localStorage

•
Search again by clicking a recent search button

•
Responsive layout for desktop and mobile screens

Technologies used

•
HTML5

•
CSS3

•
JavaScript

•
Fetch API

•
REST API

•
JSON

•
Browser localStorage

API used

This project uses the 

TVmaze API.

The search endpoint is:

Plain Text


https://api.tvmaze.com/search/shows?q=search-term



The API returns JSON data, which the application converts into JavaScript objects and displays on the page.

How to run the project

1.
Download or clone this repository.

2.
Open the project folder in Visual Studio Code.

3.
Open index.html with the Live Server extension.

4.
Search for a movie or TV show.

You can also open index.html directly in a browser, but Live Server is recommended during development.

Project files

Plain Text


movie-search-app/
│
├── index.html    # Page structure
├── style.css     # Page styling and responsive layout
├── script.js     # API requests, search logic, and localStorage
└── README.md     # Project documentation



How it works

1.
The user enters a movie or show name in the search field.

2.
JavaScript reads the form input.

3.
The search term is safely added to the TVmaze API URL.

4.
fetch() sends a GET request to the API.

5.
The JSON response is converted into JavaScript data.

6.
JavaScript creates a card for each result.

7.
The search term is saved in localStorage.

8.
Recent searches remain available after refreshing the browser.

Example search terms

Try searching for:

•
Batman

•
Friends

•
Breaking Bad

•
Sherlock

•
The Office

What I learned

This project helped me practice:

•
Selecting HTML elements with querySelector()

•
Handling form submissions

•
Sending GET requests with fetch()

•
Working with async and await

•
Checking HTTP responses with response.ok

•
Converting JSON with response.json()

•
Using query parameters

•
Rendering dynamic HTML with JavaScript

•
Handling missing API data safely

•
Saving and reading data with localStorage

•
Handling loading, success, and error states

Future improvements

•
Add a View Details button

•
Add a details modal

•
Add a clear history button

•
Add a dark mode switch

•
Add filters by genre or release year

•
Add pagination or a Load More button

•
Add a favorites feature

•
Deploy the application with GitHub Pages

Author

Nashra Khalid

•
GitHub: 

Tech-Nashra

•
LinkedIn: 

Nashra Khalid

