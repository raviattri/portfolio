# Ravi Attri portfolio: single landing page (React + Vite)

    npm install
    npm run dev       # local preview
    npm run build     # output in dist/ (works on any host or sub-folder, no rewrite rules needed)

One page, six sections: Home, About, Skills, Resume, Portfolio, Contact.
Sticky top menu bar (00 Home ... 05 Contact) highlights the section you are in; the side toggle (burger) opens the drawer menu.
Below 980px the menu bar hides and the toggle drawer is used.

Content: src/data.js. Accent colour: --ac in src/site.css.
Contact form posts to forms/contact.php (needs PHP hosting).

## Structure
    src/App.jsx              page = all sections in order
    src/sections/            Home, About, Skills, Resume, Portfolio, Contact
    src/components/          Header (menu bar, drawer, social rail, footer), DotGrid, Head, Count, Quotes
    src/hooks.js             scroll-spy, in-view hook, asset path helper
    src/data.js              all content
    src/site.css             styles
