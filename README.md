# Nebiyat's Kiosk

Price list for Nebiyat's Kiosk in Oromo and Amharic, built as a simple static web page.

**Live page:** https://nebu96.github.io/Nebiyats-Kiosk/

## Files

```
index.html       page structure
css/style.css    styling
js/app.js        search, category filters, display
data/prices.js   all items and prices
```

## Updating prices

Edit only `data/prices.js`. Each item looks like this:

```js
["Paastaa", "ፓስታ", 125]
```

- Change the number to change the price (in birr).
- Use `null` instead of a number to show "ask at the counter".

GitHub Pages updates the live page a minute or two after you save the change.
