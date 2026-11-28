IMAGES FOLDER
=============

Put your photos and project screenshots in this folder.

Suggested names:

  your-photo.jpg        Your portrait for the home page (square or 4:5)
  project-one.jpg       Screenshot for the featured project
  project-two.jpg       Screenshot for the next project
  project-three.jpg     ...and so on

How to use a photo on the home page
-----------------------------------
1. Copy your photo into this folder.
2. Open index.html.
3. Find the comment that begins "PHOTO — this is a placeholder".
4. Add this line inside <aside class="portrait">:

   <img src="images/your-photo.jpg" alt="Photo of Your Name" />

The CSS will fill the card automatically.

How to use a screenshot on the projects page
--------------------------------------------
1. Copy the screenshot into this folder.
2. Open projects.html.
3. Inside the project's <div class="thumb ..."> add:

   <img src="images/project-one.jpg" alt="Screenshot of Project One" />

Keep the thumb colours or remove the number — whichever you prefer.

Image tips
----------
- Keep files small: under 500 KB each is a good target.
- JPG is good for photos. PNG is good for screenshots.
- Always write a short alt description for every image.
