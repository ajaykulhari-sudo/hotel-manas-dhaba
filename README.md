# Hotel Manas Dhabha: website

Static one-page site for **Hotel Manas Dhabha**, a highway hotel, restaurant and event venue on NH-66 (Mumbai–Goa highway) at Tilore, Mangaon, Raigad. There's no build step: open `index.html` or serve the folder.

```
python3 -m http.server 4522
```

## Files

| File | What |
|---|---|
| `index.html` | The whole site, in this order: hero + booking bar, Stay (4 room types), Eat, Celebrate (party plot + banquet), Made for the road, Photos, Find us, Good to know |
| `styles.css` | Design system and responsive rules (breakpoints at 1080, 860 and 600px) |
| `script.js` | Booking deep link, WhatsApp links, room photo dots, reveal-on-scroll, gallery filter + lightbox, floating Book / WhatsApp buttons |
| `images/` | 40 photos from the booking engine, resized to ≤1800px. The food shots are cropped to remove the poster text. |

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

The look is meant to be a bold highway house, and deliberately different from the other DigiStay hotel sites.

- **Palette:** rice `#F6EFE3`, ink `#191613`, chilli `#C2361F`, turmeric `#E7A532`, leaf green `#23483A`.
- **Type:** Bricolage Grotesque (display) + Figtree (body).
- **Signature pieces:**
  - a photo collage hero with a rotating "Open 7:30 AM to midnight" stamp;
  - a scrolling facts ticker;
  - big capacity numbers on the event venues;
  - a green food section with tilted dish cards;
  - a chilli-red footer.
- **Mobile:** fixed "Book a room" bar plus a WhatsApp button.
- **Motion:** respects `prefers-reduced-motion`.
