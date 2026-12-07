# A5
## Authors
Names: Jerusha Pala 

Emails: jpala@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
I used Angular. I also used specific libraries like Bootstrap (for responsive grid componenets), Leaflet (for the interactive map on the main page), and RxJS for the 
requests to USGS Earthquake Catalog API. 


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
You'd just need Node and npm (and an internet connection for the API calls). Start
in the root folder, then: 
    npm install 
    npx ng serve 
Then, open http://localhost:4200 in a browser. 


3. How long, in hours, did it take you to complete this assignment?
I started on Friday (brainstorming), Saturday (designing+coding), Sunday (coding). 
It took around 12 hours. 


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    - USGS Earthquake Catalog API documentation: https://earthquake.usgs.gov/fdsnws/event/1/
    - Leaflet documentation (for the map on my main page): https://leafletjs.com/reference.html
    - Bootstrap documentation for creating the grid: https://getbootstrap.com/docs/5.3/
    - Angular documentation (for routing, HTTP): https://angular.dev
    - OpenStreetMap tile: https://www.openstreetmap.org/copyright
    - Generative AI example queries: 
        - What color palette can I go for an earthy, but also clean aesthetic? 
        - What are the steps to integrating the map on the main page? 
        - How can I have dots on the map to represent the earthquake, and how can I color-code
          them by magnitude? 
        - Here are my wireframes, what can I change to make things more intuitive? 


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
N/A 


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
I use a cream + almost black + dark orange color scheme ( #f6f1e9, #1d1f24, #d9480f). I also used a green-to-red scale for the earthquake magnitude. For text font, 
I used Space Grotesk for headings. I used Bootstrap's cards and buttons, which I restyled by adding rounded corners, adding a border/accented borders. 


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
On each page, I had the header (with my nav bar) and the footer. I also used a QuakeCard
on each of the pages to show each earthquake. Also my FilterBar is shared by my Map and List pages. 


9. pages.
My homepage has a map with color-coded earthquake markers. List page allows the user
to view the earthquakes without the map-view, and to also sort displayed earthquakes with
filters. I have a Detail page which shows more details for a selected earthquake (+quakes nearby). My About page explains how to use the website and where the data comes from. 


10. interactive feature(s).
Users can filter earthquakes by time, magnitude, and state. The Map updates and zooms
in on a chosen state. And users can interact with the map (hover or click a dot). 


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
I fetch data from the USGS Earthquake Catalog API. I make 3 different requests. 
The main query sends a time window, magnitude, a bounding box around the US, 
Alaska, Hawaii, and Puerto Rico, and a sort order. The detail page looks up 
a selected earthquake with its eventid. The 3rd request finds other earthquakes that
occurred within 100km of that earthquake (using the epicenter's lat+long and a 30-day window). 
This matters because users likely find this info important only when it's current/live. For example, 
"Wait, I felt a quake early this morning. Let me see if it actually happened and where it might've occurred. 
What was it's magnitude?" Then, they might find it and go to the Detail page and see which other 
earthquakes occurred nearby (maybe a foreshock, aftershock, etc.). 

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
I decided to prioritize responsive design. This matters because let's say the user suddenly felt
an earthquake and they want to quickly and conveniently find out to get more info, and maybe
they don't have access to their laptop in that moment. Or another case, say the user wants to focus on 
using the interactive map; then they'd likely find it easier to do that on a laptop (for
the bigger map view). My website adapts its layout with Bootstrap's grid. Also, as the screen 
shrinks, my navbar collapses into the 3 lines to open/close the menu. The map's height also changes. 
On a tablet/desktop, the earthquake cards show up in 3 columns, 2 for tablet, and 1 column for phone. 
