# Abi Farms — Dairy Farm Website

Website for **Abi Farms**, a family dairy farm with 200+ cows (including native Kangayam cows) in Tamil Nadu.
Customers can order A1/A2 milk by fat content, curd, ghee, butter, cheese, the limited Seempal special and organic manure, choose delivery or pickup, pay by UPI or cash, and track the delivery live. The whole site works in **English and Tamil** (தமிழ்).

**Live site:** https://YOUR-USERNAME.github.io/abi-farms/

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `products.html` | Shop (all products) |
| `cart.html` | Cart, delivery/pickup, map pin, payment |
| `track.html` | Order status, ETA, live delivery map |
| `about.html` | About the farm, feed, nutrition, gallery, farm-visit booking |
| `reviews.html` | Customer reviews |

## Built with
HTML5, CSS3 (Flexbox, Grid, media queries), plain JavaScript, Leaflet + OpenStreetMap (maps), Google Fonts (Fraunces, Nunito Sans, Noto Sans Tamil). Hosted on GitHub Pages.

## How to edit
- **Prices, products, stock, phone, UPI ID, farm location:** `js/data.js`
- **Tamil translations:** `js/lang.js` (change only the Tamil side)
- **Colours and fonts:** top of `css/style.css`
- **Farm photos:** put them in `images/gallery/` and follow the comment in `about.html`

## Note
This is a front-end prototype: orders, reviews and stock are saved in the visitor's browser (localStorage). A live version would need a backend (e.g. Firebase) for orders, real GPS tracking and payment confirmation.
