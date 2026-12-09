YOUR OWN PHOTOS AND VIDEOS
==========================

1. Copy your photo or video into this folder (assets/custom/).
   Use simple names with no spaces, e.g. pastor.jpg, welcome-1.jpg, youth.mp4

2. Open js/main.js, find the "CUSTOM MEDIA" section near the top, and type the
   path between the quotes, for example:

     pastor: "assets/custom/pastor.jpg",
     welcome: ["assets/custom/welcome-1.jpg", "", "assets/custom/welcome-3.mp4", ""],
     nextSteps: { first: "assets/custom/first-timer.jpg", ... },
     ministries: { youth: "assets/custom/youth.mp4", ... },

   Leave a slot as "" to keep the current photo.

Where each slot appears
- pastor ............ OUR LEAD PASTOR (home page + About page)
- welcome [1-4] ..... the 4 floating images around "A place of encounter..."
                      (1 top-left, 2 top-right, 3 bottom-left, 4 bottom-right)
- nextSteps ......... "There's a place for you" rows + the photo that follows the
                      mouse: first, member, prayer, join, counsel, wa (WhatsApp)
- ministries ........ "Grow. Serve. Manifest." panels + the Ministries page:
                      women, youth, men, children, media

Tips
- Photos: JPG or WEBP, about 1600 px wide, under 500 KB each.
- Videos: MP4, muted, 10-20 seconds, under 8 MB. They play silently on a loop.
- Don't link photos from Facebook or Instagram: those links expire after a few
  days. Always save the file here instead.
- If a file is missing or misspelled, the site quietly shows the previous photo.
