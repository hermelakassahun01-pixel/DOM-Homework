# DOM Homework Assignment

## Project Description

This assignment is a practice project for learning **DOM manipulation and traversal using JavaScript**.

The project contains three files:

* `index.html`
* `style.css`
* `script.js`

## index.html

The HTML file builds the structure of the page using:

* `<ul>` to create a list
* `<li>` to create list items
* `<button>` to create a button
* `<p>` to display text

## style.css

The CSS file is used to style the HTML elements.

I practiced:

* Selecting elements by **ID**
* Selecting elements by **class**
* Adding styles to the page

## script.js

The JavaScript file is used for DOM manipulation and traversal.

I practiced:

### `document.querySelector()`

Selects the first element that matches a CSS selector.

### `nextElementSibling`

Moves from the current element to its next HTML element.

For example:

```text
orange → apple → mango
```

If the current item is `orange`, `nextElementSibling` moves to `apple`.

### `textContent`

Gets the text inside an HTML element.

For example:

```js
element.textContent
```

can return:

```text
apple
```

### `if...else`

Used to check whether the current list item has a next sibling.

If a next item exists, its text is displayed.

If there is no next item, the program displays:

```text
No more items
```

