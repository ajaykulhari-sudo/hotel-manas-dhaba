# Hotel Manas Dhabha: website

Static one-page site for **Hotel Manas Dhabha**, a highway hotel, restaurant and event venue on NH-66 (Mumbai–Goa highway) at Tilore, Mangaon, Raigad. There's no build step: open `index.html` or serve the folder.

```
python3 -m http.server 4522
```

## Files

This site uses the Kachnar layout (DigiStay template-1): the same `styles.css` and `script.js` from `ajaykulhari-sudo/kachnar`, re-coloured and pointed at this property.

| File | What |
|---|---|
| `index.html` | Home: hero, booking bar, welcome, rooms, restaurant feature, facilities, gallery, reviews, location, CTA |
| `rooms.html` | Superior, Super Deluxe, Classic Deluxe and Premium, each with specs and amenities |
| `facilities.html` | The Hotel: restaurant, party plot, banquet hall, for the road, front desk, policies |
| `gallery.html` | Photos grouped by hotel, rooms, restaurant, weddings and events |
| `contact.html` | Enquiry form (opens an email to the hotel), phone, address, map, directions |
| `images/` | 33 photos from the booking engine |

## Booking

- **"See rates" form:** opens `https://digibooking.in/hotel/0b6cc98d-661e-412d-8371-36ff4232229d?checkIn=DD-MM-YYYY&checkOut=DD-MM-YYYY&rooms=<adults>-0`. Verified: the engine shows the chosen dates.
- **Every "Book" button (`[data-book]`):** goes to `https://digibooking.in/H781`.
- **WhatsApp and phone:** +91 91585 51877. Email: manasdhabha@gmail.com.

## Where the content comes from

- **Booking engine** (`/booking-engine/public/property/H781`): name, address, lat/long, contact details, check-in/out times, description (since 2017, restaurant hours 7:30 AM–midnight, party plot for 2,000, AC banquet hall for ~200), amenities, room types, room amenities, rates, terms, and all photos.
- **MIS (`property`):** the Google review link (place id `ChIJhU1Jtr466DsR8SmbnOfLlBM`).
- **Rates shown:**
  - Superior Room from ₹2,200 and Super Deluxe Room from ₹3,500 are room-only rates, each +₹250 with breakfast and +5% GST.
  - Classic Deluxe and Premium had no sellable rate plan on the engine when this was built, so they say "see rates".
- **Deliberately left out:** star rating, review scores, distances to landmarks, testimonials and a total room count. None of these were confirmed.

## Things the hotel should confirm

1. **Name spelling.** The engine and logo say *Dhabha*; the building signage and promo posters say *Dhaba*. The site uses *Dhabha*.
2. **Check-in time.** The engine field says check-in 12:00 / check-out 11:00, but the T&C text says check-in 10:00 AM. The site uses 12 noon / 11 AM.
3. **Room count.** The description says "8 AC rooms and 2 Superior rooms", but the engine has 32 rooms set up (Superior 8, Super Deluxe 2, Classic Deluxe 16, Premium 6). No count is shown on the site.
4. **Payment.** The engine is prepaid, but the T&C says full payment at check-out.
5. **Food photos.** These came from the hotel's own promo posters; swap in real dish photos when available.
6. **Listed amenities with no photo or description.** "Water Park" and "Adventure Activities" are listed in the engine but not shown on the site.

## Design

- **Layout:** Kachnar's layout, page for page.
- **Banner photo:** only the night photo of the building, on every page hero and CTA banner. The owner preferred it over the other exterior shots.
- **Palette:** the logo red `#A8322A` and a dark brown `#2B1A16` replace Kachnar's green, on a near-white background.
- **Fonts:** Fraunces + Inter, as in Kachnar.
- **Copy:** headlines have no italic words, and there's no section numbering.
