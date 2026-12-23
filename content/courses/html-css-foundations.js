export default {
  id: "html-css-foundations",
  version: 1,
  status: "published",
  title: "HTML and CSS Foundations",
  subtitle: "Build accessible, responsive web pages from first principles",
  summary:
    "Learn how browsers turn HTML and CSS into pages, write semantic and accessible markup, style it with confidence, and publish a responsive profile page that works for everyone.",
  description: `Every website, web app and online form starts as HTML and CSS. HTML describes what each piece of content *is*: a heading, a list, a link, a form field. CSS describes how it should *look*: colour, spacing, layout. Get those two right and the page works on a phone, a laptop, a screen reader and a keyboard, before you write any JavaScript.

This course teaches the reasoning behind the rules. You will learn why one heading level matters more than font size, why a label beats hint text, why the "last rule wins" idea breaks down, and why a box ends up wider than the width you gave it. Each lesson corrects a common misconception and most include a hands-on exercise that checks your HTML automatically.

You will finish by building and publishing an accessible personal profile page, tested with a keyboard, at 320 pixels wide, for colour contrast and with the W3C HTML validator.`,
  school: "programming",
  level: "beginner",
  audience: "Complete beginners and self-taught builders who want to write web pages that are well structured, responsive and accessible.",
  updated: "2026-12",
  tags: ["html", "css", "web", "accessibility", "semantic html", "forms", "flexbox", "grid", "responsive design", "wcag"],
  skills: [
    "Write valid, semantic HTML documents",
    "Build accessible forms with labels and error messages",
    "Apply the CSS cascade, specificity and inheritance",
    "Size and space elements with the box model",
    "Lay out pages with Flexbox and Grid",
    "Make pages responsive with mobile-first media queries",
    "Test pages for keyboard access, contrast and validity",
  ],
  objectives: [
    "Explain how a browser turns HTML and CSS files into the page you see",
    "Structure a page with headings, landmarks, lists, links, images and tables that carry meaning",
    "Build forms that every user can complete, including people using screen readers",
    "Predict which CSS rule applies to an element and why",
    "Calculate element sizes with the box model and choose between Flexbox and Grid",
    "Make a page that works from 320 pixels wide upwards, with visible focus and reduced motion support",
    "Check a page with the HTML validator, a keyboard and a contrast checker before publishing",
  ],
  prerequisites: { courses: [], knowledge: ["Comfortable using a web browser and creating and saving text files"] },
  resources: [
    { title: "MDN Web Docs: HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", note: "Reference for every HTML element and attribute" },
    { title: "MDN Web Docs: CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS", note: "Reference for CSS properties, selectors and units" },
    { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css", note: "A free, structured CSS course" },
    { title: "web.dev: Learn Accessibility", url: "https://web.dev/learn/accessibility", note: "Accessibility fundamentals for web developers" },
    { title: "W3C: How to Meet WCAG (Quick Reference)", url: "https://www.w3.org/WAI/WCAG22/quickref/", note: "The Web Content Accessibility Guidelines, filterable by level" },
    { title: "W3C Markup Validation Service", url: "https://validator.w3.org/", note: "Check your HTML for errors" },
  ],
  glossary: [
    { term: "HTML", definition: "HyperText Markup Language: the language that describes the structure and meaning of web content." },
    { term: "CSS", definition: "Cascading Style Sheets: the language that describes how HTML content is presented." },
    { term: "Element", definition: "A piece of an HTML document, usually written as an opening tag, content and a closing tag." },
    { term: "Attribute", definition: "Extra information on an element's opening tag, such as href on a link or alt on an image." },
    { term: "DOM", definition: "Document Object Model: the tree of objects the browser builds from your HTML." },
    { term: "Semantic HTML", definition: "Using elements for their meaning (heading, list, button) rather than for how they look." },
    { term: "Landmark", definition: "A major region of a page, such as header, nav, main or footer, that assistive technology lets users jump between." },
    { term: "Alt text", definition: "The text alternative for an image, set with the alt attribute and read in place of the image." },
    { term: "Screen reader", definition: "Software that reads the content and structure of a page aloud or sends it to a braille display." },
    { term: "Selector", definition: "The part of a CSS rule that chooses which elements the rule applies to." },
    { term: "Cascade", definition: "The algorithm that decides which declaration wins when several rules set the same property on the same element." },
    { term: "Specificity", definition: "A weight calculated from a selector's IDs, classes and element names, used by the cascade to break ties." },
    { term: "Inheritance", definition: "The way some property values, such as color and font-family, pass from a parent element to its children." },
    { term: "Box model", definition: "The rule that every element is a rectangle made of content, padding, border and margin." },
    { term: "Flexbox", definition: "A CSS layout method for arranging items along one axis, a row or a column." },
    { term: "Grid", definition: "A CSS layout method for arranging items in rows and columns at the same time." },
    { term: "Media query", definition: "A CSS condition, such as a minimum viewport width, that applies styles only when it is true." },
    { term: "Viewport", definition: "The visible area of the browser window in which the page is displayed." },
    { term: "WCAG", definition: "Web Content Accessibility Guidelines: the W3C standard for accessible web content, with levels A, AA and AAA." },
    { term: "Contrast ratio", definition: "A measure from 1:1 to 21:1 of the difference in brightness between text and its background." },
  ],
  modules: [
    {
      id: "web-and-semantic-html",
      title: "How the web works and semantic HTML",
      summary: "How browsers build pages from your files, and how to structure a document with headings, landmarks, lists and links that carry meaning.",
      lessons: [
        {
          id: "how-a-browser-builds-a-page",
          title: "How a browser turns files into a page",
          objectives: [
            "Describe the separate jobs of HTML, CSS and JavaScript",
            "Explain the steps a browser takes from a URL to pixels on screen",
            "Explain why a page that looks right can still be broken",
          ],
          body: `When you open a web page, it feels like one thing. Behind it are separate files, each with a different job, and a browser that assembles them in a fixed sequence. Knowing that sequence explains many things beginners find mysterious, such as why a mistake in your HTML sometimes shows up nowhere and sometimes breaks the whole layout.

## Three languages, three jobs

- **HTML** (HyperText Markup Language) describes *what the content is*: this is a heading, this is a list, this is a link, this is a form field.
- **CSS** (Cascading Style Sheets) describes *how the content looks*: colours, fonts, spacing and layout.
- **JavaScript** describes *how the page behaves* when something happens, such as a click or a form being submitted.

Keeping these jobs separate is not just tidiness. A screen reader, a search engine and a browser's reading mode all work from your HTML, often ignoring your CSS completely. If the HTML says "heading", every one of those tools knows it is a heading. If only the CSS makes the text look big and bold, none of them do.

## From URL to pixels

Here is a simplified version of what happens when you visit a page:

1. **Request.** The browser asks a server for the document at the URL, and the server sends back an HTML file.
2. **Parse HTML.** The browser reads the HTML from top to bottom and builds the **DOM** (Document Object Model), a tree of objects representing every element.
3. **Fetch linked files.** While parsing, the browser finds references to stylesheets, scripts and images and requests those too.
4. **Parse CSS.** Stylesheets are turned into a similar structure of rules.
5. **Style.** The browser works out which CSS rules apply to each element in the DOM.
6. **Layout.** It calculates the size and position of every box on the page.
7. **Paint.** It draws the pixels.

Some of these steps overlap in practice. For example, the browser starts fetching a stylesheet while it is still parsing the rest of the HTML. The order of dependencies holds, though: there is nothing to style until there is a DOM, and nothing to paint until layout has run.

Here is a small but complete document. Every page you write in this course starts from this shape:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Opening hours | Riverside Library</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Opening hours</h1>
    <p>We are open every day except public holidays.</p>
  </body>
</html>
\`\`\`

The \`<link>\` element in the \`head\` is how the HTML points to the CSS file. The browser sees it during parsing and fetches \`styles.css\`.

## The forgiving parser

Browsers are designed to recover from broken HTML rather than refuse to show it. If you forget a closing tag, misspell an element or nest things incorrectly, the parser follows a set of recovery rules from the HTML standard and builds *some* DOM anyway.

:::warning Misconception: "It looks right, so the HTML is right"
Because the parser fixes mistakes silently, a page can look fine while its DOM is not what you meant. A missing \`</li>\` or an unclosed \`<a>\` can quietly change the tree, so a later CSS rule or a screen reader sees a different structure from the one you wrote. Looking at the page is not a test of your HTML. Later in this course you will use the W3C validator to check it properly.
:::

You can see the DOM the browser actually built by opening your browser's developer tools (usually F12, or right-click and choose "Inspect"). The Elements or Inspector panel shows the DOM, not your original source. Comparing the two is a quick way to catch a parser repair you didn't expect.

## Why this matters for accessibility

**Assistive technologies**, such as screen readers, screen magnifiers and voice control, read information from the browser's **accessibility tree**, which the browser builds from the DOM. Each element contributes a role (heading, link, button), a name (the link text, the label of a field) and sometimes a state (checked, expanded). Your HTML is therefore the main input to how a page is experienced by people who cannot see it or cannot use a mouse. That is why this course treats correct, meaningful HTML as the foundation rather than a detail.`,
          keyTerms: [
            { term: "DOM", definition: "Document Object Model: the tree of objects the browser builds by parsing your HTML." },
            { term: "Parsing", definition: "Reading source text and turning it into a structured representation, such as the DOM." },
            { term: "Accessibility tree", definition: "A version of the DOM that browsers expose to assistive technologies, listing each element's role, name and state." },
            { term: "Assistive technology", definition: "Software or hardware that helps disabled people use computers, such as screen readers, magnifiers and switch devices." },
          ],
          exercise: {
            type: "order",
            title: "From URL to pixels",
            prompt: "Put these steps in the order a browser needs them to display a page for the first time.",
            items: [
              "Request the HTML document from the server",
              "Parse the HTML into the DOM",
              "Fetch the stylesheet linked in the head",
              "Work out which CSS rules apply to each element",
              "Calculate the size and position of every box",
              "Paint the pixels on screen",
            ],
            explain:
              "Each step depends on the one before it. The browser can only discover the stylesheet by parsing the HTML, can only match CSS rules once it has a DOM and the rules, can only lay out boxes once their styles are known, and can only paint once layout is done. In practice, fetching and parsing overlap, but the dependencies stay in this order.",
          },
          check: [
            {
              type: "single",
              prompt: "A designer makes a line of text look like a heading using only CSS: large, bold, on its own line. Which of these relies on the HTML element, not the styling, to decide what is a heading, and so would miss this one?",
              options: [
                "A screen reader listing the headings on the page",
                "A sighted visitor reading the page in a normal browser",
                "The browser's paint step",
                "The layout step that sizes the text",
              ],
              answer: 0,
              feedback: [
                "Correct: screen readers build their list of headings from the HTML elements, not from appearance. Styled text in a paragraph is still a paragraph.",
                "A sighted visitor goes by the visual styling, so it looks like a heading to them. That is exactly why the problem goes unnoticed.",
                "Painting only draws what the styles say. It works from the styling and never decides what counts as a heading.",
                "Layout sizes boxes from the styles. It works from the styling and never decides what an element means.",
              ],
              explain: "Meaning comes from the HTML element. CSS changes appearance only, so tools that rely on structure, such as screen readers, ignore the styling.",
            },
            {
              type: "single",
              prompt: "You forget a closing tag, but the page still looks correct. What is the most accurate conclusion?",
              options: [
                "The parser repaired it, so the DOM may differ from what you meant",
                "Closing tags are optional in HTML, so nothing is wrong with the page",
                "The CSS file fixed the missing tag",
                "The error will only matter once you add JavaScript that reads the DOM",
              ],
              answer: 0,
              feedback: [
                "Correct: parsers recover from errors by following repair rules, which can change the structure in ways you can't see.",
                "A few end tags are optional in specific places, but you can't rely on that in general, and an unclosed element can swallow content that follows it.",
                "CSS cannot change the DOM's structure. It only styles what the parser built.",
                "A changed structure can affect CSS selectors and assistive technologies immediately, not only scripts.",
              ],
              explain: "Browsers recover from broken HTML silently, so appearance is not proof of correct structure. Use the validator and developer tools to check.",
            },
          ],
          takeaways: [
            "HTML gives content meaning, CSS gives it appearance and JavaScript gives it behaviour.",
            "The browser parses HTML into the DOM, applies CSS, lays out boxes and then paints.",
            "Browsers silently repair broken HTML, so a page that looks right can still have the wrong structure.",
            "Assistive technologies read the accessibility tree, which comes from your HTML.",
          ],
        },
        {
          id: "document-structure-and-headings",
          title: "Document structure and headings",
          objectives: [
            "Write the required parts of an HTML document and explain what each does",
            "Build a logical heading outline with exactly one h1",
            "Choose heading levels by structure, not by size",
          ],
          body: `Every HTML document has the same skeleton. Each part is there for a reason, and leaving one out causes problems that are easy to miss when you only look at the page.

## The skeleton, line by line

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Lemon cake recipe | Ana's Kitchen</title>
  </head>
  <body>
    <!-- visible content goes here -->
  </body>
</html>
\`\`\`

- **\`<!DOCTYPE html>\`** tells the browser to use standards mode. Without it, browsers fall back to "quirks mode", which imitates the inconsistent behaviour of very old browsers and changes how some CSS is applied.
- **\`<html lang="en">\`** is the root element. The \`lang\` attribute declares the page's language. Screen readers use it to choose the right pronunciation, and browsers use it for hyphenation and translation offers. A French page read with English pronunciation rules is very hard to follow.
- **\`<head>\`** holds information *about* the page that isn't displayed in the page itself.
- **\`<meta charset="utf-8">\`** tells the browser how to decode the bytes of the file into characters. Put it first in the head so accented letters and symbols display correctly.
- **The viewport meta tag** makes the page render at the device's width on phones. You will study it in the responsive design lesson.
- **\`<title>\`** is the text shown in the browser tab, in bookmarks and in search results. It is also the first thing a screen reader announces when the page loads. Make it unique and descriptive, with the specific page first: "Lemon cake recipe | Ana's Kitchen", not "Home".
- **\`<body>\`** holds everything visible.

## Headings are an outline, not a font size

HTML has six heading levels, \`<h1>\` to \`<h6>\`. Together they form the page's outline, like the table of contents of a report.

Many screen reader users move through a page by jumping from heading to heading, or by opening a list of all the headings. That list is only useful if the levels reflect the structure:

\`\`\`html
<h1>Lemon cake</h1>
  <h2>Ingredients</h2>
    <h3>For the cake</h3>
    <h3>For the icing</h3>
  <h2>Method</h2>
  <h2>Storage</h2>
\`\`\`

(The indentation is only there to show the outline. Browsers ignore it.)

Three rules keep the outline useful:

1. **One \`<h1>\` per page**, naming what the whole page is about. The HTML standard doesn't strictly forbid more, but a single \`h1\` is the widely recommended practice because it gives every page one clear top-level title.
2. **Don't skip levels going down.** After an \`h2\`, the next level down is \`h3\`, not \`h4\`. A jump makes listeners wonder whether they missed a section.
3. **Going back up is fine.** After an \`h3\`, you can start a new \`h2\` section.

:::warning Misconception: "I'll use h4 because I want smaller text"
Choosing a heading level for its default size is the most common heading mistake. The level describes the position in the outline; CSS controls the size. If your design wants a section heading that looks small, write the correct level and style it:

\`\`\`css
h2 { font-size: 1.25rem; }
\`\`\`

The reverse mistake is just as common: making a paragraph bold and large instead of using a heading. It looks like a heading but is invisible in a screen reader's list of headings.
:::

## Worked example: fixing an outline

A recipe page has this markup:

\`\`\`html
<h1>Ana's Kitchen</h1>
<h1>Lemon cake</h1>
<h4>Serves 8</h4>
<p><b>Ingredients</b></p>
<h3>Method</h3>
\`\`\`

Read it as a table of contents and the problems appear. There are two top-level titles. "Serves 8" is a detail, not a section, so it should be a paragraph. "Ingredients" is a real section disguised as bold text. "Method" is an \`h3\` with no \`h2\` above it. The fixed version:

\`\`\`html
<h1>Lemon cake</h1>
<p>Serves 8</p>
<h2>Ingredients</h2>
<h2>Method</h2>
\`\`\`

The site name "Ana's Kitchen" belongs in the page header, usually as a link to the home page, rather than as a competing \`h1\`.

A quick self-test: read only your headings aloud, in order. If they sound like a sensible table of contents, the outline is right.`,
          keyTerms: [
            { term: "Doctype", definition: "The <!DOCTYPE html> line that puts the browser in standards mode." },
            { term: "Standards mode", definition: "The rendering mode in which browsers follow current HTML and CSS specifications." },
            { term: "Heading outline", definition: "The hierarchy formed by a page's h1 to h6 elements, used like a table of contents." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Repair a recipe page outline",
            prompt: `This recipe page has a broken structure. Fix it so that:

- the \`<html>\` element declares the language as English with \`lang="en"\`
- the \`<head>\` has a descriptive \`<title>\` that includes the recipe's name
- there is **exactly one** \`<h1>\`, naming the recipe
- "Ingredients" and "Method" are \`<h2>\` section headings
- no heading levels are skipped (this short page needs no \`h4\`, \`h5\` or \`h6\`)

Keep "Serves 8" on the page, but as a paragraph, not a heading.`,
            starter: `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
  </head>
  <body>
    <h1>Ana's Kitchen</h1>
    <h1>Lemon cake</h1>
    <h4>Serves 8</h4>
    <p><b>Ingredients</b></p>
    <ul>
      <li>200 g flour</li>
      <li>2 lemons</li>
    </ul>
    <h3>Method</h3>
    <p>Mix, bake for 40 minutes, then cool.</p>
  </body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Lemon cake recipe | Ana's Kitchen</title>
  </head>
  <body>
    <h1>Lemon cake</h1>
    <p>Serves 8</p>
    <h2>Ingredients</h2>
    <ul>
      <li>200 g flour</li>
      <li>2 lemons</li>
    </ul>
    <h2>Method</h2>
    <p>Mix, bake for 40 minutes, then cool.</p>
  </body>
</html>`,
            checks: [
              { description: "The html element has lang=\"en\"", selector: "html", attr: { name: "lang", value: "en" } },
              { description: "The title includes the recipe's name", selector: "head title", text: "Lemon" },
              { description: "Serves 8 is kept as a paragraph", selector: "p", text: "Serves 8" },
              { description: "There is exactly one h1", selector: "h1", min: 1, max: 1 },
              { description: "Ingredients is an h2", selector: "h2", text: "Ingredients" },
              { description: "Method is an h2", selector: "h2", text: "Method" },
              { description: "No h4, h5 or h6 is used", selector: "h4, h5, h6", min: 0, max: 0 },
            ],
            hints: [
              "Add lang=\"en\" inside the opening <html> tag, and a <title> inside <head>.",
              "Remove the site-name h1 and turn the 'Serves 8' heading into a <p>.",
              "Replace the bold paragraph and the h3 with two h2 elements.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A news site's design shows article section titles in small grey capitals. The developer used `<h5>` for them, directly under the article's `<h1>`, because h5 is small by default.",
              prompt: "What should the developer change?",
              options: [
                "Use h2, since the sections sit right under the h1, and size them in CSS",
                "Keep h5, because the visual design matches the default size",
                "Replace the headings with bold paragraphs so the size is easier to control",
                "Use h1 for every section title so they are all equally important",
              ],
              answer: 0,
              feedback: [
                "Correct: sections directly under the h1 are h2 in the outline. CSS can make an h2 look as small as the design requires.",
                "Default size is the wrong reason to choose a level. Jumping from h1 to h5 tells screen reader users that levels are missing.",
                "Bold paragraphs vanish from the heading list that screen reader users rely on for navigation.",
                "Several h1 elements flatten the outline, so the article title no longer stands above its sections.",
              ],
              explain: "Heading levels describe structure. Choose the level from the outline, then style its size in CSS.",
            },
            {
              type: "multi",
              prompt: "Which problems does a missing or wrong `lang` attribute cause? Select all that apply.",
              options: [
                "Screen readers may pronounce the text using the wrong language's rules",
                "Browsers may offer to translate the page incorrectly",
                "The page will refuse to load in some browsers",
                "CSS rules stop applying to the body",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: screen readers choose pronunciation from the declared language.",
                "Yes: browsers use the declared language to decide whether and from which language to offer translation.",
                "No: pages load without a lang attribute. The problems are subtler, which is why it is often forgotten.",
                "No: lang has no effect on whether CSS rules apply (except rules that deliberately select by language).",
              ],
              explain: "The lang attribute tells software which language the content is in. Without it, speech, hyphenation and translation can all go wrong.",
            },
          ],
          takeaways: [
            "Every page needs a doctype, an html element with lang, a head with charset and a unique title, and a body.",
            "Headings form an outline that screen reader users navigate by, so choose levels by structure.",
            "Use one h1 per page and don't skip levels going down; control size with CSS.",
          ],
          resources: [
            { title: "W3C WAI: Headings tutorial", url: "https://www.w3.org/WAI/tutorials/page-structure/headings/", note: "How to structure headings accessibly" },
          ],
        },
        {
          id: "landmarks-lists-and-links",
          title: "Landmarks, lists and links",
          objectives: [
            "Mark up page regions with header, nav, main and footer",
            "Choose between unordered lists, ordered lists and plain paragraphs",
            "Write links with descriptive text and a real href",
          ],
          body: `A page built entirely from \`<div>\` elements can look perfect and still be close to useless for anyone who is not looking at it. This lesson covers the elements that give a page its regions and its connections.

## Div soup

\`<div>\` and \`<span>\` are generic containers. They carry no meaning at all, which makes them useful as styling hooks and useless as structure. "Div soup" is a page where everything is a div:

\`\`\`html
<div class="header">
  <div class="logo">Riverside Library</div>
  <div class="menu">
    <span class="item" onclick="go('/events')">Events</span>
    <span class="item" onclick="go('/visit')">Visit us</span>
  </div>
</div>
<div class="content">...</div>
<div class="footer">© Riverside Library</div>
\`\`\`

The class names say "header" and "menu", but class names are for CSS. Browsers and screen readers do not read them as structure. And the clickable spans are not links: they cannot be reached with the Tab key, they don't appear in a screen reader's list of links, and you cannot open them in a new tab.

## Landmarks

**Landmark elements** mark the major regions of a page. Screen readers let users list landmarks and jump straight to one, the same way a sighted user glances at the layout.

| Element | Region | Typical content |
|---|---|---|
| \`<header>\` | Introductory content | Site name, logo, main navigation |
| \`<nav>\` | Navigation | A group of important links |
| \`<main>\` | The main content | What this particular page is about |
| \`<aside>\` | Related content | A sidebar, related links |
| \`<footer>\` | Closing content | Copyright, contact details, legal links |

Use exactly one visible \`<main>\` per page. \`<header>\` and \`<footer>\` act as page-wide landmarks when they are used at the top level of the body; inside an \`<article>\` they simply describe that article. If a page has two \`<nav>\` elements, for example main navigation and a footer menu, give each a name with \`aria-label\` (such as \`aria-label="Footer"\`) so a listener can tell them apart.

The div soup above, rewritten:

\`\`\`html
<header>
  <p><a href="/">Riverside Library</a></p>
  <nav>
    <ul>
      <li><a href="/events">Events</a></li>
      <li><a href="/visit">Visit us</a></li>
    </ul>
  </nav>
</header>
<main>...</main>
<footer>
  <p>© Riverside Library</p>
</footer>
\`\`\`

It is barely longer, it can be styled in exactly the same way, and it now has structure that every tool understands.

## Lists

Use a list whenever you have a group of similar items. Screen readers announce lists with their length ("list, 5 items"), which tells a listener what to expect before they start.

- \`<ul>\` (unordered list) when the order doesn't matter: features, ingredients, navigation links.
- \`<ol>\` (ordered list) when the order matters: steps in a method, a top-ten ranking.
- Each item is an \`<li>\`. Apart from \`<script>\` and \`<template>\`, \`<li>\` is the only element allowed directly inside \`<ul>\` or \`<ol>\`.

A navigation menu is a list of links, which is why the example puts \`<ul>\` inside \`<nav>\`. If you don't want bullet points, remove them with CSS (\`list-style: none\`), not by abandoning the list.

## Links

A link is an \`<a>\` element with an \`href\` attribute pointing somewhere. Without \`href\`, an \`<a>\` is not a link: it is not focusable with the keyboard and does nothing when activated.

**Link text must make sense on its own.** Screen reader users often pull up a list of every link on a page, read out of context. A list of "click here, click here, read more" tells them nothing.

\`\`\`html
<!-- Vague -->
<p>To see this month's events, <a href="/events">click here</a>.</p>

<!-- Descriptive -->
<p>See <a href="/events">this month's events</a>.</p>
\`\`\`

The descriptive version also helps sighted users, who scan links when skimming.

:::tip Links go places; buttons do things
If activating it takes the user to another page or another part of this page, use \`<a href>\`. If it performs an action, such as submitting a form, opening a menu or playing a video, use \`<button>\`. Using the right element gives you the correct keyboard behaviour for free.
:::`,
          keyTerms: [
            { term: "Div soup", definition: "Markup built mostly from generic div and span elements, leaving the page without meaningful structure." },
            { term: "Landmark element", definition: "An element such as header, nav, main, aside or footer that marks a major region of the page." },
            { term: "aria-label", definition: "An attribute that gives an element an accessible name, for example to tell two nav regions apart." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Turn div soup into landmarks",
            prompt: `Rewrite this library page's body using semantic elements. Your page must have:

- a \`<header>\` containing the site name and a \`<nav>\`
- inside the \`<nav>\`, a list (\`<ul>\` with \`<li>\` items) of **at least three** real links, each \`<a>\` with an \`href\`
- exactly one \`<main>\` holding the page content
- a \`<footer>\`

The clickable \`<span>\` elements must be gone.`,
            starter: `<div class="header">
  <div class="logo">Riverside Library</div>
  <div class="menu">
    <span class="item" onclick="go('/events')">Events</span>
    <span class="item" onclick="go('/visit')">Visit us</span>
    <span class="item" onclick="go('/join')">Join the library</span>
  </div>
</div>
<div class="content">
  <h1>Welcome to Riverside Library</h1>
  <p>Borrow books, use the computers or join a reading group.</p>
</div>
<div class="footer">© Riverside Library</div>`,
            solution: `<header>
  <p><a href="/">Riverside Library</a></p>
  <nav>
    <ul>
      <li><a href="/events">Events</a></li>
      <li><a href="/visit">Visit us</a></li>
      <li><a href="/join">Join the library</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>Welcome to Riverside Library</h1>
  <p>Borrow books, use the computers or join a reading group.</p>
</main>
<footer>
  <p>© Riverside Library</p>
</footer>`,
            checks: [
              { description: "The page has a header", selector: "header" },
              { description: "The header contains a nav", selector: "header nav" },
              { description: "The nav lists at least three links with an href", selector: "nav ul li a", min: 3, attr: { name: "href", nonEmpty: true } },
              { description: "There is exactly one main", selector: "main", min: 1, max: 1 },
              { description: "The page has a footer", selector: "footer" },
              { description: "No clickable spans remain", selector: "span[onclick]", min: 0, max: 0 },
            ],
            hints: [
              "Replace each div with the landmark element that matches its class name.",
              "Inside <nav>, write <ul><li><a href=\"/events\">Events</a></li>...</ul>.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which link text is best for a link to a page of bus timetables?",
              options: ["Bus timetables", "Click here", "Read more", "https://example.com/transport/bus/timetables"],
              answer: 0,
              feedback: [
                "Correct: it describes the destination and makes sense when read alone in a list of links.",
                "\"Click here\" says nothing about the destination, and assumes the user is clicking.",
                "\"Read more\" is meaningless out of context, and pages often repeat it many times.",
                "A raw URL is long and tedious to listen to, and harder to scan than plain words.",
              ],
              explain: "Link text should describe where the link goes, because people often scan or list links without the surrounding sentence.",
            },
            {
              type: "single",
              prompt: "A step-by-step guide to resetting a router has six steps that must be done in sequence. Which markup fits best?",
              options: ["An ol with six li elements", "A ul with six li elements", "Six paragraphs numbered by hand", "Six divs with a class of step"],
              answer: 0,
              feedback: [
                "Correct: an ordered list tells assistive technology that the order matters and how many steps there are.",
                "An unordered list implies the order doesn't matter, which is wrong for sequential steps.",
                "Hand-typed numbers look right but aren't structure, and they must be renumbered by hand if a step is added.",
                "Divs carry no meaning; a screen reader won't announce a list or its length.",
              ],
              explain: "Use ol when the sequence matters. The browser numbers the items and assistive technology announces the list and its length.",
            },
          ],
          takeaways: [
            "Class names are for CSS; meaning comes from the elements themselves.",
            "Use header, nav, main and footer so users can jump between page regions, with exactly one main.",
            "Group similar items in ul or ol, and write link text that makes sense on its own.",
            "Links need an href and go somewhere; buttons perform actions.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which part of a page does a screen reader announce first when the page loads?",
            options: ["The title element", "The first h1", "The first link", "The footer"],
            answer: 0,
            feedback: [
              "Correct: the title identifies the page in tabs and history, and is announced when the page opens.",
              "The h1 is important, but the title is announced before the user reaches the content.",
              "Links are reached as the user moves through the page, not announced on load.",
              "The footer is at the end of the page and is not announced first.",
            ],
            explain: "The title is the page's name in tabs, bookmarks, search results and screen readers, so it should be unique and descriptive.",
          },
          {
            type: "debug",
            language: "html",
            prompt: "This article outline has one structural mistake. Click the line with the heading level that breaks the outline.",
            code: `<h1>Caring for houseplants</h1>
<h2>Light</h2>
<h3>Bright, indirect light</h3>
<h3>Low light</h3>
<h2>Watering</h2>
<h4>How often to water</h4>
<h2>Repotting</h2>`,
            answerLine: 6,
            fix: "<h3>How often to water</h3>",
            explain: "\"How often to water\" is a subsection of the h2 \"Watering\", so it should be an h3. Jumping from h2 to h4 skips a level. Going back up from h3 to h2 (line 5) is fine.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Complete the markup so the main navigation is a proper landmark.",
            code: `<header>
  <____>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
    <!-- the closing tags are not shown -->`,
            accept: ["nav"],
            explain: "The nav element marks a group of major navigation links as a navigation landmark, so users can jump straight to it.",
          },
          {
            type: "scenario",
            scenario: "A web shop's product page uses `<span class=\"link\" onclick=\"location='/basket'\">Basket</span>` for its basket link. A customer who uses only a keyboard reports that they cannot reach the basket.",
            prompt: "What is the best fix?",
            options: [
              "Replace the span with <a href=\"/basket\">Basket</a>",
              "Add a hover effect so the span looks more like a link",
              "Make the span's text blue and underlined",
              "Add a second onclick handler for keyboard users",
            ],
            answer: 0,
            feedback: [
              "Correct: a real link is focusable with Tab, activates with Enter, appears in the links list and can be opened in a new tab.",
              "Hover effects only help mouse users. The span still cannot receive keyboard focus.",
              "Styling changes appearance only. The span is still not focusable or announced as a link.",
              "A span cannot receive keyboard focus by default, so no keyboard event would ever reach it.",
            ],
            explain: "Native elements bring their behaviour with them. A link built from a span lacks focus, keyboard activation and its role.",
          },
          {
            type: "multi",
            prompt: "Which statements about landmarks are true? Select all that apply.",
            options: [
              "A page should have exactly one visible main element",
              "Screen reader users can list landmarks and jump directly to one",
              "Two nav elements on one page can be distinguished with aria-label",
              "A div with class=\"header\" is treated as a header landmark",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: main identifies the page's primary content, and there should be only one visible at a time.",
              "True: landmark navigation is a common way to move around a page quickly.",
              "True: naming each nav (for example \"Main\" and \"Footer\") lets listeners tell them apart.",
              "False: class names are for styling and carry no meaning to assistive technology.",
            ],
            explain: "Landmarks come from semantic elements, not class names. Use one main, and name repeated landmarks.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why a page that looks correct in the browser can still have broken HTML.",
            modelAnswer:
              "Browsers follow error-recovery rules, so they build a DOM and display something even when the HTML has mistakes such as missing closing tags. The repaired DOM can differ from what the author intended, which can break CSS selectors or confuse assistive technologies. You need a validator and the developer tools, not just your eyes, to confirm the structure.",
            keyPoints: [
              "Browsers silently repair broken HTML instead of showing an error",
              "The repaired DOM may differ from the intended structure",
              "Validation or inspecting the DOM is needed to confirm correctness",
            ],
          },
        ],
      },
    },
    {
      id: "images-tables-and-forms",
      title: "Images, tables and forms",
      summary: "Give images useful text alternatives, mark up data tables so they can be understood cell by cell, and build forms everyone can complete.",
      lessons: [
        {
          id: "images-and-alt-text",
          title: "Images and meaningful alt text",
          objectives: [
            "Decide whether an image is informative, decorative or functional",
            "Write alt text that conveys an image's purpose in context",
            "Explain why width and height attributes improve loading",
          ],
          body: `An image on a web page is invisible to anyone who can't see it: people using screen readers, people with images turned off to save data, and search engines. The \`alt\` attribute provides a **text alternative** that stands in for the image. Writing a good one is a judgement call, and this lesson gives you a method for making it.

## The basic element

\`\`\`html
<img src="reading-group.jpg" alt="Six people discussing a book around a library table"
     width="800" height="533">
\`\`\`

- \`src\` is the image file.
- \`alt\` is the text alternative.
- \`width\` and \`height\` give the image's dimensions in pixels. The browser uses them to reserve the right amount of space before the image downloads, so the text below doesn't jump when the image arrives. CSS can still resize the image; the browser keeps the proportions from these two numbers.

## Ask what the image is for

The right alt text depends on the image's **purpose in this context**, not just on what it shows. The same photo can need different alt text on different pages. Sort every image into one of three groups.

**1. Informative images** add information. Write what someone would miss if the image were gone, in a short phrase or sentence.

\`\`\`html
<img src="map.png" alt="The library is on the corner of River Street and Mill Lane, opposite the station">
\`\`\`

For a chart, the alt should give the point the chart makes, such as "Loans rose from 3,000 in January to 5,000 in June". If the data needs more than a sentence, put a full description or a table in the page text next to the image.

**2. Decorative images** add nothing that isn't already in the text: a flourish, a background texture, a stock photo next to a heading that says the same thing. Give them an **empty** alt:

\`\`\`html
<img src="divider-leaves.png" alt="">
\`\`\`

\`alt=""\` tells screen readers to skip the image entirely. That is different from leaving the attribute out. When \`alt\` is **missing**, many screen readers fall back to reading the file name, so the listener hears something like "divider dash leaves dot png".

**3. Functional images** are inside a link or button. Their alt text must describe the *action or destination*, because it becomes the link's name:

\`\`\`html
<a href="/"><img src="logo.svg" alt="Riverside Library home page"></a>
\`\`\`

A link whose only content is an image with no alt has no accessible name at all, so a screen reader can only announce "link".

:::warning Misconception: "Alt text should describe everything in the picture"
Alt text is not a caption competition. "A photograph of a red-brick building with eleven windows, a blue door and a cloudy sky" is long and probably beside the point. Ask what job the image does on this page. On a "Visit us" page, "The library's entrance, a blue door beside the bike racks" helps someone find it. On a page about Victorian architecture, the bricks and windows might be exactly the point.
:::

## Common mistakes

| Mistake | Problem | Better |
|---|---|---|
| \`alt="image"\` or \`alt="photo"\` | Screen readers already announce it as an image | Describe the content or purpose |
| \`alt="IMG_2041.jpg"\` | File names mean nothing to people | Describe, or use \`alt=""\` if decorative |
| Missing \`alt\` | File name may be read out | Always include \`alt\`, even if empty |
| Text inside an image | Can't be resized, translated or searched | Use real text styled with CSS |

## Captions

When an image needs a visible caption, use \`<figure>\` and \`<figcaption>\`:

\`\`\`html
<figure>
  <img src="loans-chart.png" alt="Bar chart: monthly loans rose from 3,000 in January to 5,000 in June">
  <figcaption>Book loans, January to June</figcaption>
</figure>
\`\`\`

The caption is visible to everyone, and the alt describes what the image itself shows. Avoid repeating the same words in both: if the caption already says everything, the alt can be shorter.

A useful test is to read the page aloud with each image replaced by its alt text. If the page still makes sense and nothing is repeated pointlessly, the alt text is doing its job.`,
          keyTerms: [
            { term: "Text alternative", definition: "Text that serves the same purpose as non-text content, such as an image's alt attribute." },
            { term: "Decorative image", definition: "An image that adds no information; it should have an empty alt attribute (alt=\"\")." },
            { term: "Functional image", definition: "An image inside a link or button, whose alt text names the action or destination." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Fix the alt text on a library page",
            prompt: `This page has three images, and all three have alt text problems.

- \`team.jpg\` is an **informative** photo of the library staff. Give it a short, meaningful description.
- \`divider.png\` is purely **decorative**. Give it an empty alt (\`alt=""\`) so screen readers skip it.
- \`chart.png\` is an **informative** chart showing that visits doubled from 1,000 in 2024 to 2,000 in 2025. Give it alt text that states that point.

No image may be left without an \`alt\` attribute, and no alt may be a generic word like "image" or a file name.`,
            starter: `<h1>About Riverside Library</h1>
<img src="team.jpg">
<p>Our team of eight runs events all year round.</p>
<img src="divider.png" alt="divider.png">
<h2>Our year</h2>
<img src="chart.png" alt="image">`,
            solution: `<h1>About Riverside Library</h1>
<img src="team.jpg" alt="The eight members of library staff standing in front of the main bookshelves">
<p>Our team of eight runs events all year round.</p>
<img src="divider.png" alt="">
<h2>Our year</h2>
<img src="chart.png" alt="Chart: library visits doubled from 1,000 in 2024 to 2,000 in 2025">`,
            checks: [
              { description: "Every image has an alt attribute", selector: "img:not([alt])", min: 0, max: 0 },
              { description: "The staff photo has non-empty alt text", selector: "img[src=\"team.jpg\"]", attr: { name: "alt", nonEmpty: true } },
              { description: "The decorative divider has an empty alt", selector: "img[src=\"divider.png\"]", attr: { name: "alt", value: "" } },
              { description: "The chart has non-empty alt text", selector: "img[src=\"chart.png\"]", attr: { name: "alt", nonEmpty: true } },
              { description: "No alt text is a generic word or a file name", selector: "img[alt=\"image\" i], img[alt=\"photo\" i], img[alt=\"picture\" i], img[alt$=\".png\" i], img[alt$=\".jpg\" i]", min: 0, max: 0 },
            ],
            hints: [
              "Empty alt means the attribute is present with nothing between the quotes: alt=\"\".",
              "For the chart, write the conclusion a sighted reader would take from it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A blog post's heading reads \"10 tips for better sleep\". Next to it is a stock photo of a person sleeping, which adds no information beyond the heading.",
              prompt: "What is the best alt value for the photo?",
              options: ["alt=\"\"", "alt=\"Person sleeping\"", "No alt attribute at all", "alt=\"10 tips for better sleep\""],
              answer: 0,
              feedback: [
                "Correct: the image is decorative in this context, so an empty alt lets screen readers skip it.",
                "Not harmful, but it adds noise: the listener learns nothing they need, on every visit.",
                "A missing alt may cause the file name to be read aloud, which is worse than either alternative.",
                "Repeating the heading means screen reader users hear the same words twice.",
              ],
              explain: "Decide by purpose. An image that repeats nearby text or is purely visual should have alt=\"\".",
            },
            {
              type: "single",
              prompt: "A site's logo is the only content of a link to the home page. Which alt text is best?",
              options: ["Riverside Library home page", "Logo", "Blue and green leaf logo", "An empty alt (alt=\"\")"],
              answer: 0,
              feedback: [
                "Correct: as a functional image, its alt becomes the link's name, so it should say where the link goes.",
                "\"Logo\" doesn't say whose logo or where the link leads.",
                "Describing the artwork doesn't tell the user what the link does.",
                "An empty alt would leave the link with no name, so it would be announced as just \"link\".",
              ],
              explain: "For an image inside a link or button, write alt text that names the destination or action.",
            },
          ],
          takeaways: [
            "Choose alt text by the image's purpose on this page: informative, decorative or functional.",
            "Decorative images get alt=\"\"; never leave the alt attribute out.",
            "Functional images need alt text that names the link's destination or the button's action.",
            "Set width and height so the browser can reserve space before the image loads.",
          ],
          resources: [
            { title: "W3C WAI: Images tutorial", url: "https://www.w3.org/WAI/tutorials/images/", note: "Includes a decision tree for choosing alt text" },
          ],
        },
        {
          id: "tables-for-data",
          title: "Tables for data",
          objectives: [
            "Recognise when content is tabular data and when it is not",
            "Mark up a data table with a caption, header cells and scope",
            "Explain how header cells help screen reader users",
          ],
          body: `Tables have a bad reputation on the web because they were once used to lay out whole pages. That misuse is long gone, but the lesson people took from it, "never use tables", is wrong too. When your content really is a grid of data, a table is the right element, and marking it up properly makes it usable for everyone.

## What counts as tabular data?

A table is right when the information has **two dimensions**: rows and columns where every cell is understood by looking up its row heading and its column heading. A timetable, a price comparison or exam results are tabular. A page layout with a sidebar is not; neither is a list of features displayed in two columns for appearance.

:::warning Misconception: "Tables are a quick way to make columns"
Using a table for layout tells screen readers the content is data, so they announce rows, columns and cell positions that mean nothing. Layout tables also stay rigid on small screens. For visual columns, use CSS Flexbox or Grid, which you will meet in module 4.
:::

## The parts of a data table

\`\`\`html
<table>
  <caption>Opening hours, Riverside Library</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Opens</th>
      <th scope="col">Closes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Monday</th>
      <td>09:00</td>
      <td>18:00</td>
    </tr>
    <tr>
      <th scope="row">Saturday</th>
      <td>10:00</td>
      <td>16:00</td>
    </tr>
  </tbody>
</table>
\`\`\`

- **\`<caption>\`** is the table's title. It must be the first thing inside \`<table>\`. Screen readers announce it when the user reaches the table, so they know what the table is about before hearing any cells.
- **\`<thead>\`** and **\`<tbody>\`** group the header rows and body rows. They also give you useful CSS hooks.
- **\`<tr>\`** is a table row.
- **\`<th>\`** is a header cell. **\`<td>\`** is a data cell.
- **\`scope\`** tells the browser which cells a header applies to: \`scope="col"\` for a column heading, \`scope="row"\` for a row heading.

## Why header cells matter

A sighted user glances up and across to understand a cell. A screen reader user moves through the table one cell at a time. When the headers are marked up, the screen reader announces them as context. Arriving at "16:00" in the example, the listener hears something like "Saturday, Closes, 16:00". Without \`<th>\` elements, they hear only "16:00" and have to remember the column and row headings themselves.

Making the first row bold with \`<b>\` or CSS looks like a header row but provides none of this. As with headings, the appearance is not the meaning.

## Keep data tables simple

Tables with merged cells or several levels of headers are much harder to navigate by ear. They need extra markup (the \`headers\` and \`id\` attributes) to stay understandable. Often the better fix is to split one complex table into two simple ones.

A few further tips:

- Put units in the header ("Price (£)") rather than in every cell, which reduces repetition.
- Don't leave cells empty if the emptiness means something; write "None" or "Closed".
- Avoid putting a heading for the table outside it instead of a caption. A nearby \`<h2>\` is fine as a section heading, but the caption is what ties the title to the table itself.

## Tables on small screens

A wide table can overflow a narrow phone screen. A common, simple approach is to put the table in a container that scrolls sideways when needed:

\`\`\`html
<div class="table-scroll" role="region" aria-labelledby="hours-caption" tabindex="0">
  <table>
    <caption id="hours-caption">Opening hours, Riverside Library</caption>
    ...
  </table>
</div>
\`\`\`

\`\`\`css
.table-scroll { overflow-x: auto; }
\`\`\`

The \`tabindex="0"\` lets keyboard users focus the region so they can scroll it with the arrow keys, and the role and label give that focusable region a name. Only the table scrolls, not the whole page.`,
          keyTerms: [
            { term: "Header cell", definition: "A th element that labels a row or column of a data table." },
            { term: "scope attribute", definition: "Tells the browser whether a th applies to its column (col) or its row (row)." },
            { term: "Caption", definition: "The caption element: a table's title, placed first inside the table and announced by screen readers." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Mark up a timetable properly",
            prompt: `This bus timetable is built as a table but has no header cells and no caption. Fix it so that:

- the table has a \`<caption>\` describing it
- the first row is inside a \`<thead>\` and uses \`<th scope="col">\` for its three headings
- the first cell of each body row (the stop name) is a \`<th scope="row">\`

Remove the \`<b>\` tags: header cells don't need them.`,
            starter: `<table>
  <tr>
    <td><b>Stop</b></td>
    <td><b>First bus</b></td>
    <td><b>Last bus</b></td>
  </tr>
  <tr>
    <td>Station</td>
    <td>06:15</td>
    <td>23:40</td>
  </tr>
  <tr>
    <td>Market Square</td>
    <td>06:22</td>
    <td>23:47</td>
  </tr>
</table>`,
            solution: `<table>
  <caption>Route 7 bus times, Monday to Friday</caption>
  <thead>
    <tr>
      <th scope="col">Stop</th>
      <th scope="col">First bus</th>
      <th scope="col">Last bus</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Station</th>
      <td>06:15</td>
      <td>23:40</td>
    </tr>
    <tr>
      <th scope="row">Market Square</th>
      <td>06:22</td>
      <td>23:47</td>
    </tr>
  </tbody>
</table>`,
            checks: [
              { description: "The table has a caption", selector: "table > caption" },
              { description: "The header row has three column headers", selector: "thead th[scope=\"col\"]", min: 3 },
              { description: "Each stop name is a row header", selector: "tbody th[scope=\"row\"]", min: 2 },
              { description: "No b elements remain in the table", selector: "table b", min: 0, max: 0 },
            ],
            hints: [
              "The caption goes immediately after the opening <table> tag.",
              "Wrap the first row in <thead>...</thead> and change its td elements to th scope=\"col\".",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these are good uses of an HTML table? Select all that apply.",
              options: [
                "Comparing three phone plans by price, data and contract length",
                "A school timetable with days as columns and periods as rows",
                "Placing a sidebar to the left of the main content",
                "Showing a list of team members' photos in a neat grid",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: each cell is understood from its row (plan) and column (feature), which is tabular data.",
                "Yes: a timetable is a classic two-dimensional grid of data.",
                "No: that is page layout. Use CSS Grid or Flexbox for it.",
                "No: a grid of photos is a visual arrangement of a list, not data with row and column headings. Use a list and CSS Grid.",
              ],
              explain: "Use tables when each cell is understood by its row and column headings. For visual arrangement, use CSS layout.",
            },
            {
              type: "fill",
              prompt: "To say that a th element labels the cells in its row, you give it the attribute scope=\"____\".",
              accept: ["row"],
              explain: "scope=\"row\" marks a row header and scope=\"col\" marks a column header.",
            },
          ],
          takeaways: [
            "Use tables for two-dimensional data, never for layout.",
            "Give every data table a caption, and mark headers with th and scope.",
            "Screen readers announce header cells as context, so bold text is no substitute.",
            "Keep tables simple; split complex ones where you can.",
          ],
          resources: [
            { title: "W3C WAI: Tables tutorial", url: "https://www.w3.org/WAI/tutorials/tables/", note: "Simple and complex table patterns" },
          ],
        },
        {
          id: "accessible-forms",
          title: "Accessible forms",
          objectives: [
            "Connect every input to a visible label",
            "Choose input types and attributes that help users enter data",
            "Write error messages that are announced and easy to fix",
          ],
          body: `Forms are where users get things done: signing up, paying, booking, asking for help. They are also where poor markup does the most harm, because a form that one person can't complete is a door closed to them. Good form markup is mostly about connecting the right pieces of text to the right fields.

## Labels

Every field needs a visible \`<label>\`, connected to its input. The usual way is to give the input an \`id\` and the label a matching \`for\` attribute:

\`\`\`html
<label for="email">Email address</label>
<input id="email" name="email" type="email" autocomplete="email" required>
\`\`\`

The connection does three things:

- A screen reader announces the label when the field is focused, with something like "Email address, edit text, required".
- Clicking or tapping the label focuses the field, which gives a much bigger target, especially useful for small checkboxes.
- Voice control users can say "click email address" to reach it.

You can also wrap the input inside the label (\`<label>Email address <input ...></label>\`), which connects them without \`for\` and \`id\`. Either way, each \`id\` must be unique on the page, or the connection breaks.

:::warning Misconception: "Grey hint text inside the field can replace the label"
Many designs show a field's name only as faint hint text inside the empty box. It looks tidy, but the hint disappears as soon as the user starts typing, so they have to delete their answer to check what was asked. The text is usually too faint to meet contrast requirements, and some assistive technologies don't announce it reliably. Keep a visible label above or beside the field. In-field hint text, if you use it at all, should only give an example, such as "name@example.com".
:::

## Input types and helpful attributes

The \`type\` attribute changes how a field behaves:

| Type | What it gives you |
|---|---|
| \`email\` | An email keyboard on phones and basic format checking |
| \`tel\` | A phone number keypad |
| \`number\` | Numeric input with optional \`min\`, \`max\` and \`step\` |
| \`date\` | A date picker |
| \`password\` | Hidden characters |
| \`checkbox\`, \`radio\` | Yes/no choices and choose-one groups |

Other useful attributes:

- **\`required\`** stops the form submitting while the field is empty, and is announced by screen readers. Also say "required" in the visible label text, because not everyone sees the browser's message before they submit.
- **\`autocomplete\`** with a standard value such as \`name\`, \`email\` or \`tel\` lets the browser fill in known details. This helps everyone and especially people who find typing difficult.

A group of radio buttons needs a question as well as individual labels. Use \`<fieldset>\` with a \`<legend>\`:

\`\`\`html
<fieldset>
  <legend>How should we contact you?</legend>
  <input type="radio" id="by-email" name="contact" value="email">
  <label for="by-email">Email</label>
  <input type="radio" id="by-phone" name="contact" value="phone">
  <label for="by-phone">Phone</label>
</fieldset>
\`\`\`

A screen reader then announces something like "How should we contact you? Email, radio button, 1 of 2", so the user hears the question and the option together.

## Buttons

Submit a form with a real \`<button>\`. Inside a form, a button's default \`type\` is \`submit\`; writing \`type="submit"\` makes that explicit. Pressing Enter in a text field also submits the form, which a \`<div>\` styled as a button can't do.

## Error messages people can find

When something is wrong, the user needs to know **which field**, **what is wrong** and **how to fix it**. Connect the message to its field with \`aria-describedby\`, which points to the \`id\` of the message element:

\`\`\`html
<label for="email">Email address (required)</label>
<input id="email" name="email" type="email" required
       aria-describedby="email-error" aria-invalid="true">
<p id="email-error">Enter an email address in the format name@example.com</p>
\`\`\`

When the field is focused, a screen reader reads the label, then the described-by text. \`aria-invalid="true"\` tells assistive technology the current value failed validation. The same \`aria-describedby\` technique works for hints that are always visible, such as "We'll only use this to send your receipt".

Good error messages:

- Say what to do, not just what went wrong: "Enter a date in the future", not "Invalid date".
- Don't rely on colour alone. A red border is invisible to some colour-blind users, so include text (and optionally an icon).
- Keep the user's input, so they fix one thing instead of retyping everything.

For long forms, add a summary of errors at the top with links to each field. That pattern goes beyond this lesson, but the principle is the same: every message must be visible, specific and connected to its field.`,
          keyTerms: [
            { term: "label element", definition: "Visible text connected to a form field, via for/id or by wrapping the field." },
            { term: "Placeholder attribute", definition: "The HTML attribute that shows faint hint text inside an empty field. It disappears on typing and must never replace a label." },
            { term: "aria-describedby", definition: "An attribute that links a field to the id of extra text, such as a hint or error, which screen readers read after the label." },
            { term: "fieldset and legend", definition: "Elements that group related fields, such as radio buttons, under a shared question." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Rebuild a newsletter sign-up form",
            prompt: `This sign-up form relies on in-field hint text (the \`placeholder\` attribute) instead of labels, uses the wrong input type and submits with a \`<div>\`. Rebuild it so that:

- the name field has \`id="name"\` and a \`<label for="name">\`
- the email field has \`id="email"\`, a \`<label for="email">\`, \`type="email"\` and the \`required\` attribute
- a hint paragraph with \`id="email-hint"\` says how the address will be used, and the email input points to it with \`aria-describedby\`
- the form is submitted by a \`<button type="submit">\`

You may keep or remove the \`placeholder\` attributes, but labels must be visible.`,
            starter: `<form action="/subscribe" method="post">
  <input type="text" name="name" placeholder="Your name">
  <input type="text" name="email" placeholder="Email">
  <div class="button" onclick="submitForm()">Sign up</div>
</form>`,
            solution: `<form action="/subscribe" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" type="text" autocomplete="name">

  <label for="email">Email address (required)</label>
  <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-hint">
  <p id="email-hint">We send one newsletter a month and never share your address.</p>

  <button type="submit">Sign up</button>
</form>`,
            checks: [
              { description: "The name field has a connected label", selector: "label[for=\"name\"]" },
              { description: "The name input has id=\"name\"", selector: "input#name" },
              { description: "The email field has a connected label", selector: "label[for=\"email\"]" },
              { description: "The email input uses type=\"email\"", selector: "input#email[type=\"email\"]" },
              { description: "The email input is required", selector: "input#email[required]" },
              { description: "A hint element with id=\"email-hint\" exists", selector: "#email-hint" },
              { description: "The email input points to the hint with aria-describedby", selector: "input#email[aria-describedby~=\"email-hint\"]" },
              { description: "A real submit button is used", selector: "form button[type=\"submit\"]" },
            ],
            hints: [
              "Each label's for value must exactly match its input's id.",
              "aria-describedby takes the id of the hint element, without a # sign.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "html",
              prompt: "Clicking the label \"Phone number\" doesn't focus the field, and screen readers don't announce the label. The site's script also finds this field with getElementById(\"phone\"). Click the line with the bug.",
              code: `<form>
  <label for="phone">Phone number</label>
  <input id="telephone" name="phone" type="tel" autocomplete="tel">
  <button type="submit">Call me back</button>
</form>`,
              answerLine: 3,
              fix: "  <input id=\"phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\">",
              explain: "The label's for attribute must match the input's id. The label and the script both use \"phone\", but the input's id is \"telephone\", so the input is the line that is out of step. The name attribute doesn't take part in the label connection.",
            },
            {
              type: "single",
              prompt: "A field shows a red border when the date is invalid, and nothing else. What is the main accessibility problem?",
              options: [
                "The error relies on colour alone and gives no instructions",
                "Red borders are not allowed by WCAG",
                "The date field should use type=\"text\" instead",
                "Errors should only be shown after the whole form is submitted",
              ],
              answer: 0,
              feedback: [
                "Correct: some users can't perceive the colour change, and nobody is told what is wrong or how to fix it.",
                "Red is fine as an extra cue. The problem is that colour is the only cue.",
                "Changing the type doesn't fix the missing message. type=\"date\" is a reasonable choice here.",
                "Timing is a design choice; either way, the error needs visible text connected to the field.",
              ],
              explain: "Errors need text that says what is wrong and how to fix it, connected to the field, not just a colour change.",
            },
          ],
          takeaways: [
            "Every field needs a visible label connected by for and id, or by wrapping.",
            "In-field hint text is not a label: it disappears when the user types.",
            "Use input types, required and autocomplete to help users enter data.",
            "Connect hints and errors with aria-describedby, and never rely on colour alone.",
          ],
          resources: [
            { title: "W3C WAI: Forms tutorial", url: "https://www.w3.org/WAI/tutorials/forms/", note: "Labels, grouping, instructions and notifications" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A recipe site shows a photo of the finished dish at the top of each recipe. The recipe title is right above it, and the photo is the main way readers judge what the dish should look like when they cook it.",
            prompt: "Which alt text is most useful?",
            options: [
              "\"Golden lemon cake, cut to show a pale yellow sponge with thick white icing\"",
              "An empty alt, because the recipe title just above the photo already names the dish",
              "\"Photo of cake\"",
              "\"lemon-cake-final-v2.jpg\"",
            ],
            answer: 0,
            feedback: [
              "Correct: it gives the information a cook would use from the photo: colour, texture and the icing.",
              "Here the photo adds information beyond the title (what the result looks like), so it is informative, not decorative.",
              "Too vague to be useful, and \"photo of\" repeats what the screen reader already announces.",
              "File names mean nothing to people and should never be used as alt text.",
            ],
            explain: "Decide by purpose in context. When an image carries information readers rely on, the alt text should convey that information.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Complete the markup so the header cell labels its whole column.",
            code: `<th ____="col">Price (£)</th>`,
            accept: ["scope"],
            explain: "The scope attribute tells assistive technology which cells a header applies to; scope=\"col\" means the column below it.",
          },
          {
            type: "multi",
            prompt: "Which changes make a form field more accessible? Select all that apply.",
            options: [
              "Adding a visible label connected with for and id",
              "Using autocomplete=\"email\" on an email field",
              "Replacing the label with grey hint text inside the field",
              "Adding title=\"Email\" to the input instead of a visible label",
            ],
            answers: [0,1],
            feedback: [
              "Yes: the label names the field for everyone, including screen reader and voice control users.",
              "Yes: autocomplete lets the browser fill known details, which reduces typing and errors.",
              "No: in-field hint text disappears when typing starts and is often too faint to read.",
              "No: a title only appears as a tooltip on mouse hover, so keyboard and touch users never see it, and it is not a reliable name. Use a visible label.",
            ],
            explain: "Visible labels and autocomplete help everyone complete the form. Hint text inside the field and title tooltips cannot replace a visible label.",
          },
          {
            type: "debug",
            language: "html",
            prompt: "This radio group's question is not announced with each option. Click the line that should be a different element.",
            code: `<fieldset>
  <p>Which size would you like?</p>
  <input type="radio" id="small" name="size" value="s">
  <label for="small">Small</label>
  <input type="radio" id="large" name="size" value="l">
  <label for="large">Large</label>
</fieldset>`,
            answerLine: 2,
            fix: "  <legend>Which size would you like?</legend>",
            explain: "The question must be a legend, the first child of the fieldset. A plain paragraph isn't associated with the group, so screen readers announce \"Small, radio button\" without the question.",
          },
          {
            type: "single",
            prompt: "Why should a data table have th elements instead of a bold first row?",
            options: [
              "Screen readers announce header cells as context for each data cell",
              "th only adds default bold, centred styling, which a bold first row already gives",
              "Bold text is not allowed inside tables",
              "Browsers can only sort tables that use th",
            ],
            answer: 0,
            feedback: [
              "Correct: headers give each cell its meaning, such as \"Saturday, Closes, 16:00\".",
              "The default styling is the least important part: th creates the header relationship that screen readers announce, and bold text doesn't.",
              "Bold text is allowed; it just doesn't create header semantics.",
              "Browsers don't sort tables by themselves; that needs scripting either way.",
            ],
            explain: "Header cells create the row and column relationships that assistive technology reads out; visual bolding doesn't.",
          },
          {
            type: "fill",
            prompt: "An image that adds no information should have an alt attribute whose value is ____ (describe it in one word).",
            accept: ["empty", "blank", "\"\"", "nothing"],
            explain: "alt=\"\" (an empty value) tells assistive technology to skip a decorative image. Leaving out alt entirely is different and may cause the file name to be read.",
          },
        ],
      },
    },
    {
      id: "css-fundamentals",
      title: "CSS fundamentals",
      summary: "Select elements, predict which rule wins through the cascade, specificity and inheritance, and choose units and colours that respect users' settings and meet contrast requirements.",
      lessons: [
        {
          id: "selectors-and-the-cascade",
          title: "Selectors and the cascade",
          objectives: [
            "Write rules with type, class, ID, attribute, combinator and pseudo-class selectors",
            "Explain the order in which the cascade resolves conflicting declarations",
            "Predict which declaration applies when several rules target one element",
          ],
          body: `A CSS **rule** has two parts: a **selector**, which chooses elements, and a block of **declarations**, each a property and a value.

\`\`\`css
.notice {               /* selector */
  color: #1a1a1a;       /* declaration: property and value */
  border-left: 4px solid #0066cc;
}
\`\`\`

Writing rules is easy. The real skill is predicting what happens when several rules set the same property on the same element, which is what the **cascade** decides.

## The selectors you will use most

| Selector | Example | Matches |
|---|---|---|
| Type | \`p\` | Every \`<p>\` element |
| Class | \`.notice\` | Elements with \`class="notice"\` (one element can have several classes) |
| ID | \`#signup\` | The element with \`id="signup"\` |
| Attribute | \`input[type="email"]\` | Email inputs |
| Descendant | \`nav a\` | Any \`<a>\` inside a \`<nav>\`, at any depth |
| Child | \`ul > li\` | \`<li>\` elements that are direct children of a \`<ul>\` |
| Pseudo-class | \`a:hover\`, \`input:focus\` | Elements in a particular state |
| Grouping | \`h1, h2\` | Both: the comma means "and also" |

Classes are the workhorse of everyday CSS. They are reusable, they say what a thing is in your design ("notice", "card", "button-primary"), and, as the next lesson shows, they have a sensible weight in the cascade.

## How the cascade decides

When two or more declarations set the same property on the same element, the browser compares them in a fixed order and stops at the first difference. A simplified version for the stylesheets you write:

1. **Importance.** A declaration marked \`!important\` beats normal declarations.
2. **Specificity.** The declaration whose selector is more **specific** wins. Roughly: IDs outweigh classes, and classes outweigh element names. The next lesson covers how to calculate it.
3. **Order of appearance.** If importance and specificity are equal, the declaration that comes **later** wins. This includes order across files: a stylesheet linked later in the head comes after one linked earlier.

The full cascade also considers where a style comes from (the browser's default styles, the user's own settings and your stylesheet) and newer features such as cascade layers. You can work productively for a long time with the three steps above.

## Worked example

\`\`\`css
p        { color: black; }
.intro   { color: blue; }
p        { color: green; }
\`\`\`

\`\`\`html
<p class="intro">Welcome to the library.</p>
<p>Opening hours are below.</p>
\`\`\`

Walk through the cascade for the first paragraph. Three declarations set \`color\`, none is \`!important\`, so step 1 decides nothing. At step 2, \`.intro\` is a class selector and the two \`p\` rules are type selectors. A class is more specific, so **blue wins**, and the cascade stops there. Source order never gets a say.

The second paragraph doesn't match \`.intro\`. Only the two \`p\` rules apply, they tie on specificity, so step 3 decides: the later one wins and the text is **green**.

:::warning Misconception: "The last rule in the file always wins"
Source order is the *last* tie-breaker, not the first. It only matters when importance and specificity are equal. Many confusing CSS bugs come from adding a new rule at the bottom of the file and wondering why it has no effect: an earlier, more specific selector is still winning.
:::

## Seeing the cascade in action

Browser developer tools show the cascade for you. Select an element in the Elements or Inspector panel, and the Styles panel lists every rule that matches it, most specific first. Declarations that lost are shown crossed out. When a style doesn't apply, look there first, rather than guessing.

## About !important

\`!important\` jumps the queue, which makes it tempting as a quick fix. The trouble is that the only way to override an important declaration is another important declaration with equal or higher specificity, so one use tends to lead to another. Reserve it for rare cases such as utility classes that must always apply, and fix specificity problems by simplifying selectors instead.

## A practical habit

Write most of your styles with single class selectors (\`.card\`, \`.card-title\`) and keep type selectors for broad defaults (\`body\`, \`a\`, \`h1\`). Avoid long chains like \`main section div .card ul li a\`. They are fragile when the HTML changes, and their high specificity makes them hard to override later.`,
          keyTerms: [
            { term: "Declaration", definition: "A property and value pair inside a CSS rule, such as color: blue." },
            { term: "Pseudo-class", definition: "A keyword such as :hover or :focus that selects elements in a particular state." },
            { term: "Combinator", definition: "A symbol between selectors that expresses a relationship, such as a space (descendant) or > (child)." },
            { term: "!important", definition: "A flag that makes a declaration beat normal declarations in the cascade; best avoided except in rare cases." },
          ],
          exercise: {
            type: "predict",
            title: "Which colour wins?",
            language: "css",
            code: `.notice  { color: green; }
p.notice { color: purple; }
p        { color: orange; }`,
            prompt: "These rules apply to the HTML `<p class=\"notice\">Hello</p>`. What colour is the text? Answer with one colour word.",
            accept: ["purple"],
            explain: "No declaration is !important, so the cascade moves to specificity. p.notice has one class and one type (0,1,1), which beats .notice (0,1,0) and p (0,0,1), so purple wins even though the orange rule comes last.",
          },
          check: [
            {
              type: "single",
              prompt: "Which selector matches only the links that are direct children of a nav element?",
              options: ["nav > a", "nav a", "nav, a", "nav.a"],
              answer: 0,
              feedback: [
                "Correct: > is the child combinator, so only a elements whose parent is the nav match.",
                "The space is the descendant combinator: it matches links at any depth inside the nav, such as inside a list.",
                "The comma groups two selectors, so this matches every nav and every link.",
                "This matches a nav element with class=\"a\".",
              ],
              explain: "A space means any descendant; > means direct child; a comma means a separate selector.",
            },
            {
              type: "scenario",
              scenario: "A stylesheet contains `#sidebar a { color: navy; }` near the top. A developer adds `.link-danger { color: red; }` at the very bottom and applies class=\"link-danger\" to a link in the sidebar. The link stays navy.",
              prompt: "Why?",
              options: [
                "The ID selector is more specific, so source order never comes into it",
                "Rules at the bottom of a file are ignored",
                "A class rule must appear before any ID rule in the file, or it is skipped",
                "Class selectors can only change colour when no other rule matches the link",
              ],
              answer: 0,
              feedback: [
                "Correct: #sidebar a includes an ID, which outweighs a single class, so it wins at the specificity step before source order is considered.",
                "Rules at the bottom are applied normally; they just lose if a matching rule is more specific.",
                "Order in the file only breaks ties between rules of equal specificity; nothing is skipped because of its position.",
                "Class selectors can set colour whenever they win the cascade; here they lose on specificity, not because another rule exists.",
              ],
              explain: "Specificity is checked before source order. A later rule only wins when specificity is equal.",
            },
          ],
          takeaways: [
            "A rule is a selector plus declarations; classes are the everyday workhorse.",
            "The cascade checks importance, then specificity, then source order.",
            "The last rule only wins when everything before it ties.",
            "Use developer tools to see which declarations won and which were overridden.",
          ],
          resources: [
            { title: "web.dev: The cascade", url: "https://web.dev/learn/css/the-cascade", note: "A fuller explanation, including origins and layers" },
          ],
        },
        {
          id: "specificity-and-inheritance",
          title: "Specificity and inheritance",
          objectives: [
            "Calculate and compare the specificity of selectors",
            "Identify which properties inherit and which do not",
            "Use inherit and unitless line-height deliberately",
          ],
          body: `Two ideas explain most "why is this element styled like that?" questions: **specificity**, which decides between rules that target the same element, and **inheritance**, which passes some values from parent elements down to their children.

## Calculating specificity

Specificity is a score with three columns, usually written as (IDs, classes, types):

- **IDs** column: each \`#id\` adds 1.
- **Classes** column: each class (\`.card\`), attribute selector (\`[type="email"]\`) and pseudo-class (\`:hover\`) adds 1.
- **Types** column: each element name (\`p\`, \`nav\`) and pseudo-element (\`::before\`) adds 1.
- The universal selector \`*\` and combinators (space, \`>\`, \`+\`, \`~\`) add nothing.

Compare scores **column by column from the left**, like comparing version numbers. The first column that differs decides; the columns are not added together.

| Selector | Score |
|---|---|
| \`p\` | (0, 0, 1) |
| \`nav a\` | (0, 0, 2) |
| \`.button\` | (0, 1, 0) |
| \`nav .button:hover\` | (0, 2, 1) |
| \`#signup\` | (1, 0, 0) |
| \`#signup .button\` | (1, 1, 0) |

So \`.button\` (0, 1, 0) beats \`nav a\` (0, 0, 2), because the classes column is compared before the types column. And \`#signup\` beats \`nav .button:hover\` even though the second selector is longer. Ten classes can never beat one ID.

Two more facts complete the picture. Styles written in an HTML \`style\` attribute beat any selector in a stylesheet. And \`!important\`, as you saw, overrides all of these.

:::warning Misconception: "Use an ID to make sure the style applies"
Reaching for an ID to win a specificity fight works once and then causes the next fight, because now *everything* you want to override needs an ID too. A healthier habit is to keep specificity low and even: mostly single classes. When something won't apply, open developer tools, find the rule that is winning, and simplify it, rather than escalating.
:::

## Inheritance

Some properties pass from an element to its children automatically. Set a font on \`body\` and every paragraph, list and heading inside uses it, unless a rule sets something else for them.

\`\`\`css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  line-height: 1.5;
}
\`\`\`

As a rule of thumb, **text-related properties inherit** and **box-related properties don't**:

| Usually inherited | Not inherited |
|---|---|
| \`color\` | \`margin\`, \`padding\` |
| \`font-family\`, \`font-size\`, \`font-weight\` | \`border\` |
| \`line-height\` | \`width\`, \`height\` |
| \`text-align\` | \`background-color\` |
| \`list-style\` | \`display\` |

This makes sense: if \`border\` were inherited, putting a border on a section would put a border on every paragraph, link and list item inside it.

\`background-color\` sometimes looks inherited, but it isn't. Its default value is \`transparent\`, so the parent's background shows through the child.

Inherited values have **no specificity** at all. Any rule that targets the element directly, even the weakest type selector, beats a value it would have inherited. That is why setting \`color\` on a \`.card\` doesn't change the links inside it: the browser's default styles target \`a\` directly and give links their own colour.

## Controlling inheritance

The keyword \`inherit\` forces a property to take its parent's value, even for properties that don't normally inherit. A common use is form controls. Browsers give \`<button>\`, \`<input>\` and \`<select>\` their own font settings, so they don't pick up the font you set on \`body\`. One rule fixes that:

\`\`\`css
button, input, select, textarea {
  font: inherit;
}
\`\`\`

## Why line-height is best without a unit

\`line-height: 1.5\` (no unit) is inherited as the *ratio* 1.5, so every child calculates its own line height from its own font size. \`line-height: 24px\` is inherited as a fixed 24 pixels, so a large heading inside would get cramped lines that overlap. Using unitless line-height is a small habit that prevents a whole class of layout bugs.`,
          keyTerms: [
            { term: "Specificity score", definition: "The (IDs, classes, types) weight of a selector, compared column by column from the left." },
            { term: "inherit", definition: "A CSS keyword that makes a property take the computed value from the parent element." },
            { term: "Unitless line-height", definition: "A line-height written as a plain number, inherited as a ratio of each element's own font size." },
          ],
          exercise: {
            type: "classify",
            title: "Inherited or not?",
            prompt: "Sort these CSS properties by whether they are inherited by child elements by default.",
            categories: ["Inherited by default", "Not inherited by default"],
            items: [
              { text: "color", category: "Inherited by default" },
              { text: "font-family", category: "Inherited by default" },
              { text: "line-height", category: "Inherited by default" },
              { text: "text-align", category: "Inherited by default" },
              { text: "padding", category: "Not inherited by default" },
              { text: "border", category: "Not inherited by default" },
              { text: "margin", category: "Not inherited by default" },
              { text: "background-color", category: "Not inherited by default" },
            ],
            explain: "Text properties such as color, font-family, line-height and text-align inherit, so you can set them once on body. Box properties such as padding, border and margin don't, otherwise every descendant would repeat them. background-color isn't inherited either; it defaults to transparent, which lets the parent's background show through.",
          },
          check: [
            {
              type: "single",
              prompt: "Which selector has the highest specificity?",
              options: ["#main p", ".content .card .title", "main section article p", "a:hover"],
              answer: 0,
              feedback: [
                "Correct: (1, 0, 1). It is the only selector with an ID, and the IDs column is compared first.",
                "(0, 3, 0): three classes, but no ID, so it loses to any selector containing an ID.",
                "(0, 0, 4): four type selectors, which only count in the last column.",
                "(0, 1, 1): one pseudo-class and one type.",
              ],
              explain: "Compare the columns from the left. One ID outweighs any number of classes or type selectors.",
            },
            {
              type: "single",
              prompt: "You set `color: white` on `.banner`, but the link inside the banner stays blue. Why?",
              options: [
                "A browser rule targets the link directly, so it beats the inherited white",
                "color is not an inherited property, so the link never receives white from the banner",
                "Links can only be recoloured by an ID selector, because browser link styles are so specific",
                "The link inherits from body, not .banner, because a elements skip their parent",
              ],
              answer: 0,
              feedback: [
                "Correct: inherited values have no specificity, so any rule matching the link directly, including the browser's default, wins. Add a rule such as .banner a { color: inherit; }.",
                "color does inherit; the paragraph text in the banner turns white.",
                "Any selector that matches the link will work, such as .banner a. Browser defaults have the lowest priority of all.",
                "Elements inherit from their parent, so the link would inherit white from .banner if no rule targeted it directly.",
              ],
              explain: "Inheritance only supplies a value when nothing targets the element directly. Browser defaults for links are direct rules.",
            },
          ],
          takeaways: [
            "Specificity is compared column by column: IDs, then classes, then types.",
            "Keep specificity low and even; don't escalate with IDs or !important.",
            "Text properties inherit; box properties don't. Inherited values lose to any direct rule.",
            "Use font: inherit on form controls and unitless line-height.",
          ],
          resources: [
            { title: "web.dev: Specificity", url: "https://web.dev/learn/css/specificity", note: "Worked examples of specificity scoring" },
            { title: "web.dev: Inheritance", url: "https://web.dev/learn/css/inheritance", note: "Which properties inherit and how to control it" },
          ],
        },
        {
          id: "units-colour-and-contrast",
          title: "Units, colour and contrast",
          objectives: [
            "Choose between px, rem, em, % and vw for a given job",
            "Calculate sizes expressed in rem and em",
            "Check text colours against the WCAG AA contrast thresholds",
          ],
          body: `CSS gives you many ways to say "how big". Choosing well is not just taste: some units respect the reader's own settings and some ignore them. Colour works the same way: a palette can look stylish and still be unreadable for many people.

## Absolute and relative units

**\`px\`** is a CSS pixel, a fixed reference unit. It is not the same as a physical pixel on the screen; high-density displays use several device pixels per CSS pixel. \`px\` is good for things that shouldn't scale with text, such as a 1px border.

**Relative units** are calculated from something else:

| Unit | Relative to | Good for |
|---|---|---|
| \`rem\` | The font size of the root (\`html\`) element | Font sizes, spacing |
| \`em\` | The element's own font size (for \`font-size\` itself: the parent's) | Spacing that should grow with the element's text |
| \`%\` | Usually the parent (containing block); depends on the property | Widths in fluid layouts |
| \`vw\` / \`vh\` | 1% of the viewport's width / height | Sizes that should track the window, combined with rem for text |

## Why rem for font sizes

Browsers have a default font size, which is 16px in most browsers, and **users can change it** in their settings. Someone with low vision might set it to 24px. If your CSS says \`font-size: 1rem\`, that person gets 24px text. If it says \`font-size: 16px\`, the browser setting has no effect on it; they have to zoom the whole page instead.

\`\`\`css
html { font-size: 100%; }      /* respect the user's setting */
body { font-size: 1rem; }
h1   { font-size: 2.25rem; }   /* 36px at the default 16px */
.small-print { font-size: 0.875rem; }  /* 14px at the default */
\`\`\`

## Calculating em

\`em\` is where people get caught out. For most properties, \`1em\` equals **the element's own font size**:

\`\`\`css
.card {
  font-size: 1.25rem;  /* 1.25 × 16 = 20px */
  padding: 1.5em;      /* 1.5 × 20 = 30px, not 24px */
}
\`\`\`

The padding is calculated from the card's own 20px font size. This is useful: a button with \`padding: 0.5em 1em\` keeps the same proportions whether its text is small or large.

:::warning Misconception: "em and rem are interchangeable"
\`em\` compounds when you nest elements. If list items have \`font-size: 0.8em\`, a list inside a list gets 0.8 × 0.8 = 0.64 of the original size, and a third level gets about 0.51. \`rem\` always refers back to the root, so it doesn't compound. A sensible default: \`rem\` for font sizes, \`em\` for padding that should track the element's own text.
:::

Viewport units need care with text and height. A font size in \`vw\` alone ignores the reader's text-size setting, so mix it with rem inside \`clamp()\`, which keeps a value between a minimum and a maximum: \`font-size: clamp(1.75rem, 1rem + 2vw, 3rem)\` grows with the window but never drops below 1.75rem. For a section that fills the screen, use \`min-height: 100dvh\` rather than \`100vh\`: on phones, \`vh\` is measured as if the browser's toolbars were hidden, so a 100vh section can be cut off, while \`dvh\` (dynamic viewport height) follows the space actually visible.

Two traps with the other units: percentage padding and margin are calculated from the **width** of the containing block, even for top and bottom. And \`width: 100vw\` includes the vertical scrollbar on many desktop browsers, so it can be slightly wider than the page and cause sideways scrolling. \`width: 100%\` is usually what you want.

## Colour

CSS accepts colours in several notations, all describing the same colours:

\`\`\`css
.a { color: #0066cc; }              /* hexadecimal */
.b { color: rgb(0 102 204); }       /* red, green, blue */
.c { color: hsl(210 100% 40%); }    /* hue, saturation, lightness */
.d { color: rgb(0 102 204 / 50%); } /* with 50% opacity */
\`\`\`

Use whichever your team prefers, but define your palette once, for example as custom properties (\`--brand: #0066cc;\`), so colours stay consistent.

## Contrast

The **contrast ratio** measures the difference in brightness between text and its background, from 1:1 (identical) to 21:1 (black on white). WCAG level AA requires:

- **4.5:1** for normal text
- **3:1** for large text, which WCAG defines as at least 18 point (about 24px) or 14 point bold (about 18.7px)

Grey text on white shows how fine the line is:

| Text colour on white | Ratio | Normal text (AA) | Large text (AA) |
|---|---|---|---|
| \`#595959\` | 7.0:1 | Passes | Passes |
| \`#767676\` | 4.5:1 | Passes | Passes |
| \`#949494\` | 3.0:1 | Fails | Passes |
| \`#aaaaaa\` | 2.3:1 | Fails | Fails |

You don't calculate ratios by hand. Use a contrast checker: most browsers' developer tools show the ratio in their colour picker or accessibility panel. Check every text colour against every background it appears on, including text on buttons, links, hover states and text over images.

Colour must also never be the only way information is conveyed. A required field marked only in red, or a chart that distinguishes lines only by colour, fails people who can't tell those colours apart. Add text, patterns or icons alongside the colour.

Text isn't the only thing that needs contrast. WCAG 2.2 success criterion **1.4.11 Non-text Contrast** (level AA) asks for at least **3:1** against the adjacent colours for the parts people need to see to use a control: input borders, icons that carry meaning, and the focus indicator. A pale grey border at \`#cccccc\` on white is only about 1.6:1, so the field almost disappears; \`#767676\` passes.`,
          keyTerms: [
            { term: "rem", definition: "A unit equal to the root element's font size; respects the user's browser font setting." },
            { term: "em", definition: "A unit equal to the element's own font size (or the parent's, when used in font-size)." },
            { term: "Viewport units", definition: "vw and vh: 1% of the viewport's width or height." },
            { term: "WCAG AA contrast", definition: "At least 4.5:1 for normal text and 3:1 for large text." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make a notice readable for everyone",
            prompt: `This allotment notice uses fixed pixel font sizes and pale grey text (#949494 is only about 3:1 on white). Edit the CSS so that:

- the body text size is \`1rem\`, so it follows the reader's own browser setting
- the heading size uses rem too, such as \`1.75rem\`
- the text colour is dark enough for at least 4.5:1 on white, such as \`#767676\` or darker

Write each declaration with a space after the colon, as in the lesson, so the automatic checks can read it. The checks only look for text in your stylesheet, so a pass does not prove the page is readable. Open it in a browser, compare it with the solution and confirm your new colour's ratio with a contrast checker.`,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Allotment open day</title>
  <style>
    body { font-family: system-ui, sans-serif; font-size: 14px; color: #949494; background: #ffffff; }
    h1 { font-size: 28px; }
  </style>
</head>
<body>
  <main>
    <h1>Allotment open day</h1>
    <p>Join us on Saturday from 10:00 to 15:00. Bring gloves if you want to help with the planting.</p>
  </main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Allotment open day</title>
  <style>
    body { font-family: system-ui, sans-serif; font-size: 1rem; color: #333333; background: #ffffff; }
    h1 { font-size: 1.75rem; }
  </style>
</head>
<body>
  <main>
    <h1>Allotment open day</h1>
    <p>Join us on Saturday from 10:00 to 15:00. Bring gloves if you want to help with the planting.</p>
  </main>
</body>
</html>`,
            checks: [
              { description: "The body no longer uses a fixed 14px font size", selector: "style", text: "font-size: 14px", min: 0, max: 0 },
              { description: "The heading no longer uses a fixed 28px font size", selector: "style", text: "font-size: 28px", min: 0, max: 0 },
              { description: "Font sizes use rem", selector: "style", text: "rem" },
              { description: "The pale grey #949494 has been replaced", selector: "style", text: "#949494", min: 0, max: 0 },
              { description: "The heading and paragraph are still there", selector: "main h1 + p" },
            ],
            hints: [
              "1rem equals the reader's default font size, which is 16px unless they have changed it.",
              "The heading was twice the body size, so 1.75rem or 2rem keeps a clear difference.",
              "#767676 is about 4.5:1 on white; any darker grey, such as #595959 or #333333, has more contrast.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A design uses light grey `#949494` for 16px body text on a white background. The contrast ratio is 3.0:1.",
              prompt: "Does this meet WCAG AA, and what should change?",
              options: [
                "No: normal text needs 4.5:1, so darken it (#767676 or darker)",
                "Yes: 3:1 is the AA requirement for all text, whatever its size",
                "Yes: grey is a neutral colour, so contrast rules don't apply",
                "No, but making the 16px text bold is enough to count as large text",
              ],
              answer: 0,
              feedback: [
                "Correct: 3:1 is only enough for large text. #767676 on white is about 4.5:1.",
                "3:1 applies only to large text (at least 18pt, or 14pt bold). 16px body text needs 4.5:1.",
                "Contrast rules apply to every text colour, including greys, which are among the most common failures.",
                "Bold text counts as large only from 14pt (about 18.7px). 16px bold is still normal text.",
              ],
              explain: "WCAG AA requires 4.5:1 for normal text and 3:1 only for large text. Use a contrast checker for every combination.",
            },
            {
              type: "single",
              prompt: "A user has set their browser's default font size to 24px because of low vision. Which rule will make your paragraph text follow that setting?",
              options: [
                "p { font-size: 1rem; }",
                "p { font-size: 16px; }",
                "p { font-size: 1.2vw; }",
                "p { font-size: 12pt; }",
              ],
              answer: 0,
              feedback: [
                "Correct: rem is based on the root font size, which comes from the user's setting, so the text becomes 24px.",
                "A pixel size ignores the browser's font size setting.",
                "vw follows the window width, not the user's font preference, and gets tiny on phones.",
                "Points are an absolute unit in CSS, so this also ignores the user's setting.",
              ],
              explain: "Relative units based on the root font size let your text respect user preferences.",
            },
          ],
          takeaways: [
            "Use rem for font sizes so text follows the user's browser setting.",
            "em is relative to the element's own font size and compounds when nested.",
            "WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text.",
            "Check contrast with a tool, and never rely on colour alone to convey meaning.",
          ],
          resources: [
            { title: "W3C WAI: Understanding Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html", note: "The reasoning behind the 4.5:1 and 3:1 thresholds" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order these selectors from lowest to highest specificity.",
            items: ["p", "nav a", ".button", "nav .button:hover", "#signup"],
            explain: "Scores: p (0,0,1), nav a (0,0,2), .button (0,1,0), nav .button:hover (0,2,1), #signup (1,0,0). Columns are compared from the left, so one class beats two types and one ID beats everything here.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "The HTML is `<div class=\"card\"><h2 class=\"card-title\">Events</h2></div>`. The title should be navy but isn't. Click the line with the bug.",
            code: `.card {
  padding: 1rem;
}
.card title {
  color: navy;
}`,
            answerLine: 4,
            fix: ".card .card-title {",
            explain: "Without a dot, title is a type selector that matches <title> elements, and there are none inside the card. The class selector .card-title (or .card .card-title) is needed.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Complete the rule so the heading's size is based on the root font size and respects the user's browser setting.",
            code: `h1 { font-size: 2____; }`,
            accept: ["rem"],
            explain: "rem is relative to the root element's font size, which follows the user's default font size setting. 2rem is 32px at the default 16px.",
          },
          {
            type: "fill",
            prompt: "Under WCAG level AA, normal-size text needs a contrast ratio of at least ____:1 against its background.",
            accept: ["4.5"],
            explain: "AA requires 4.5:1 for normal text and 3:1 for large text (at least 18pt, or 14pt bold).",
          },
          {
            type: "multi",
            prompt: "You set these declarations on a section element. Which will its paragraphs inherit by default? Select all that apply.",
            options: [
              "color: #1a1a1a",
              "margin: 1rem 0",
              "padding: 2rem",
              "border: 1px solid #ccc",
            ],
            answers: [0],
            feedback: [
              "Yes: color is inherited.",
              "No: margin isn't inherited; each paragraph keeps its own default margins.",
              "No: padding isn't inherited, or every nested element would get 2rem of padding.",
              "No: border isn't inherited, or every paragraph would get a border.",
            ],
            explain: "Text properties such as color and font-family inherit; box properties such as margin, padding and border don't.",
          },
          {
            type: "scenario",
            scenario: "A nested list uses `li { font-size: 0.8em; }`. On the third level of nesting, the text is too small to read.",
            prompt: "What is happening, and what is the simplest fix?",
            options: [
              "em compounds through each level (0.8 × 0.8 × 0.8); use 0.8rem instead",
              "Nested ul elements reset text to a small default size; set it on each ul",
              "The em unit is relative to the viewport width, so it shrinks; use px instead",
              "li elements can't have a font size; set it on the ul",
            ],
            answer: 0,
            feedback: [
              "Correct: each level's font size is 0.8 of its parent's. rem refers to the root, so every level gets the same size.",
              "Lists don't reset font size; each li inherits its parent's size, and 0.8em then shrinks it again.",
              "em is relative to font size, not the viewport. px would also ignore the user's settings.",
              "li elements can have a font size; that is exactly why it compounds.",
            ],
            explain: "em for font-size is relative to the parent's font size, so it multiplies at each nesting level; rem does not.",
          },
        ],
      },
    },
    {
      id: "box-model-and-layout",
      title: "The box model and layout",
      summary: "Predict how big every box is, understand margin collapse, and arrange content with Flexbox and Grid, knowing when each fits.",
      lessons: [
        {
          id: "the-box-model",
          title: "The box model",
          objectives: [
            "Name the four layers of the box model",
            "Calculate an element's rendered width under content-box and border-box",
            "Predict when vertical margins collapse",
          ],
          body: `Every element on a page is drawn as a rectangle. Once you can predict the size of that rectangle, most "why doesn't it fit?" layout problems become arithmetic.

## Four layers

From the inside out, every box has:

1. **Content**: the text, image or child elements.
2. **Padding**: space inside the box, between the content and the border. The element's background extends into it.
3. **Border**: a line around the padding (which may be zero width).
4. **Margin**: space outside the border, separating this box from its neighbours. It is always transparent.

\`\`\`css
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #595959;
  margin: 16px;
}
\`\`\`

## The default: content-box

Here is the surprise that catches almost every beginner. By default, \`width\` sets the width of the **content area only**. Padding and border are added outside it. For the card above:

\`\`\`text
  2px border + 20px padding + 300px content + 20px padding + 2px border
= 344px from the outer edge of one border to the other
\`\`\`

The margin adds a further 16px of space on each side, so the card *occupies* 376px of horizontal room, but its visible box (border included) is 344px.

:::warning Misconception: "width: 300px makes the box 300 pixels wide"
Under the default \`box-sizing: content-box\`, it makes the *content* 300 pixels wide. Add padding and borders and the box grows. This is why two floated or inline-block "50% wide" columns with padding don't fit side by side: each is 50% plus its padding and border, so together they exceed 100%.
:::

## The fix: border-box

\`box-sizing: border-box\` changes what \`width\` means: it now includes padding and border, and the content area shrinks to make room.

\`\`\`css
.card {
  box-sizing: border-box;
  width: 300px;      /* the visible box is exactly 300px */
  padding: 20px;
  border: 2px solid #595959;
  /* content area: 300 − 40 − 4 = 256px */
}
\`\`\`

Because this is so much easier to reason about, most projects apply it to every element at the top of their stylesheet:

\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}
\`\`\`

Note that margin is outside the box in both models. \`border-box\` changes how padding and border are counted, never margin.

## Margin collapse

Vertical margins have one more rule. When the bottom margin of one block element meets the top margin of the next, they **collapse**: the gap between them is the *larger* of the two, not their sum.

\`\`\`css
h2 { margin-bottom: 24px; }
p  { margin-top: 16px; }
\`\`\`

An \`h2\` followed by a \`p\` ends up 24px apart, not 40px. This is deliberate: it lets you give every element sensible spacing without doubling the gaps between them.

Collapse only happens in specific situations, which is why it can seem random:

- Only **vertical** margins (top and bottom) collapse. Horizontal margins never do.
- It happens between adjacent block-level siblings in normal flow, and between a parent and its first or last child when no border, padding or content separates them. That second case is why a first child's top margin can seem to "escape" its parent and push the parent down instead.
- It does **not** happen for items inside a Flexbox or Grid container.

If a margin escapes its parent, adding a little padding to the parent, or making the parent a flex or grid container, stops the collapse.

## Block and inline boxes

The box model applies fully to **block** elements such as \`<p>\`, \`<div>\` and \`<section>\`, which start on a new line and fill the available width. **Inline** elements such as \`<a>\`, \`<span>\` and \`<strong>\` sit within a line of text. Setting \`width\` or \`height\` on them has no effect, and their vertical padding and margin don't push surrounding lines apart. Images are the main exception: they sit in the line but can be sized. If you need an inline element to behave like a box, for example a link styled as a button, use \`display: inline-block\` or make it a flex item.

## Check your arithmetic in developer tools

Select an element in your browser's developer tools and look for the box model diagram, usually in a Computed or Layout tab. It shows the content size and each layer's value, so you can compare your prediction with what the browser calculated.`,
          keyTerms: [
            { term: "Padding", definition: "Space between an element's content and its border, filled by the element's background." },
            { term: "Margin", definition: "Transparent space outside an element's border that separates it from other elements." },
            { term: "box-sizing", definition: "A property that decides whether width and height include padding and border (border-box) or not (content-box, the default)." },
            { term: "Margin collapse", definition: "When adjacent vertical margins combine into a single margin equal to the larger of the two." },
          ],
          exercise: {
            type: "predict",
            title: "How wide is the box?",
            language: "css",
            code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
            prompt: "No box-sizing rule is set, so the default applies. How wide is `.box` from the outer edge of its left border to the outer edge of its right border? Answer with a number and the unit, such as 100px.",
            accept: ["250px", "250", "250 px"],
            explain: "With the default content-box, width sets the content only: 200 + 20 + 20 (padding) + 5 + 5 (border) = 250px. The margin sits outside the border, so it isn't included. With box-sizing: border-box, the answer would be exactly 200px.",
          },
          check: [
            {
              type: "single",
              prompt: "A paragraph has `margin-bottom: 32px` and the next paragraph has `margin-top: 20px`. Both are ordinary block elements. How far apart are they?",
              options: ["32px", "52px", "20px", "12px"],
              answer: 0,
              feedback: [
                "Correct: adjacent vertical margins collapse to the larger of the two.",
                "That would be true if margins were added, but adjacent vertical margins between blocks collapse.",
                "Collapse keeps the larger margin, not the smaller.",
                "Margins aren't subtracted from each other.",
              ],
              explain: "Vertical margins between adjacent block siblings collapse into one margin equal to the larger value.",
            },
            {
              type: "single",
              prompt: "With `box-sizing: border-box`, an element has `width: 400px`, `padding: 30px` and `border: 5px solid`. How wide is its content area?",
              options: ["330px", "400px", "470px", "365px"],
              answer: 0,
              feedback: [
                "Correct: 400 − 30 − 30 − 5 − 5 = 330px. The box stays 400px and the content shrinks.",
                "400px is the size of the whole visible box under border-box, not the content.",
                "That is what the visible box would measure under the default content-box.",
                "This subtracts the padding and border only once; there are two sides.",
              ],
              explain: "Under border-box, width includes padding and border on both sides, so the content gets what's left.",
            },
          ],
          takeaways: [
            "Every box has content, padding, border and margin, from the inside out.",
            "By default, width sets only the content; padding and border are added on top.",
            "box-sizing: border-box makes width include padding and border, which is easier to reason about.",
            "Adjacent vertical margins collapse to the larger one, except inside Flexbox and Grid.",
          ],
          resources: [
            { title: "web.dev: Box model", url: "https://web.dev/learn/css/box-model", note: "Interactive explanation of each layer" },
          ],
        },
        {
          id: "flexbox",
          title: "Layout with Flexbox",
          objectives: [
            "Create a flex container and control the direction of its items",
            "Align items on the main and cross axes",
            "Keep visual order and keyboard order consistent",
          ],
          body: `**Flexbox** (the Flexible Box Layout) arranges items in **one dimension**: a row or a column. It is the right tool for navigation bars, toolbars, a row of cards that should share space, or centring something inside a box.

## Making a flex container

Set \`display: flex\` on a parent. Its direct children become **flex items** and are laid out in a row:

\`\`\`html
<nav class="site-nav">
  <a href="/">Home</a>
  <a href="/events">Events</a>
  <a href="/visit">Visit us</a>
</nav>
\`\`\`

\`\`\`css
.site-nav {
  display: flex;
  gap: 1rem;            /* space between items, never on the outer edges */
  flex-wrap: wrap;      /* allow items onto a new line when there's no room */
}
\`\`\`

Only direct children become flex items. Grandchildren are laid out normally inside their parent item.

## Two axes

Everything in Flexbox is described in terms of two axes:

- The **main axis** runs in the direction items are placed. With the default \`flex-direction: row\`, it runs horizontally (in left-to-right languages, from left to right).
- The **cross axis** runs perpendicular to it.

Two properties align items, one per axis:

| Property | Axis | Common values |
|---|---|---|
| \`justify-content\` | Main | \`flex-start\`, \`center\`, \`space-between\`, \`flex-end\` |
| \`align-items\` | Cross | \`stretch\` (default), \`center\`, \`flex-start\`, \`flex-end\` |

Centring a label and an icon vertically in a button, a classic headache before Flexbox, is now one declaration:

\`\`\`css
.button {
  display: inline-flex;
  align-items: center;   /* cross axis: vertical in a row */
  gap: 0.5em;
}
\`\`\`

:::warning Misconception: "justify-content is horizontal and align-items is vertical"
They follow the *axes*, not the screen. Switch to \`flex-direction: column\` and the main axis runs top to bottom, so \`justify-content\` now controls vertical placement and \`align-items\` controls horizontal placement. When an alignment property seems to do the wrong thing, check the direction first.
:::

## Sharing space

The \`flex\` property on an item controls how it grows and shrinks. The most useful values:

\`\`\`css
.search-bar { display: flex; gap: 0.5rem; }
.search-bar input  { flex: 1; }     /* take all the remaining space */
.search-bar button { flex: none; }  /* stay at its natural size */
\`\`\`

\`flex: 1\` lets an item grow to fill the free space (if several items have \`flex: 1\`, they share it equally). \`flex: none\` keeps an item at its content size. These two values handle most everyday layouts: a search field that fills the bar beside a fixed-size button, or a footer with three equal columns.

## Wrapping

By default, flex items stay on one line and shrink to fit, which can crush them on narrow screens. \`flex-wrap: wrap\` lets them flow onto further lines instead. Combine it with a minimum basis so each item has a sensible minimum width before wrapping:

\`\`\`css
.cards { display: flex; flex-wrap: wrap; gap: 1rem; }
.cards > * { flex: 1 1 15rem; }  /* grow, shrink, start from 15rem */
\`\`\`

Each line of a wrapped flex container is laid out independently, so the items in the last row may stretch wider than the ones above. If you need items to line up in neat columns *and* rows, that is a sign you want Grid, covered next.

## Keep visual order and source order the same

Flexbox can change the visual order of items with \`flex-direction: row-reverse\` or the \`order\` property. This doesn't change the order in the HTML, which is the order keyboard users tab through and screen readers read. If the second link appears first on screen, focus jumps around in a confusing way. Change the order in the HTML instead, and use these properties only when the visual and logical orders still agree.`,
          keyTerms: [
            { term: "Flex container", definition: "An element with display: flex, whose direct children become flex items." },
            { term: "Main axis", definition: "The direction in which flex items are laid out, set by flex-direction." },
            { term: "Cross axis", definition: "The axis perpendicular to the main axis." },
            { term: "gap", definition: "A property that sets space between flex or grid items without adding space at the outer edges." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Lay out a navigation bar with Flexbox",
            prompt: `The navigation links below sit in a plain vertical list. Use Flexbox so that they:

- sit in a row: make the list a flex container
- have space between them, using \`gap\`
- move onto a new line on narrow screens instead of overflowing
- line up along their centres on the cross axis

Keep the links in the same order in the HTML, so keyboard and screen reader order matches what people see. Write each declaration with a space after the colon, as in the lesson, so the automatic checks can read it. The checks only look for text in your stylesheet, so a pass does not prove the layout works. Use the same declarations as the lesson, then open the page in a browser and compare it with the solution.`,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Riverside Climbing Club</title>
  <style>
    .site-nav ul { list-style: none; margin: 0; padding: 0; }
    .site-nav a { display: block; padding: 0.5rem 0.75rem; }
    /* Add your Flexbox rules here */
  </style>
</head>
<body>
  <header>
    <nav class="site-nav" aria-label="Main">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/sessions">Sessions</a></li>
        <li><a href="/prices">Prices</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Riverside Climbing Club</title>
  <style>
    .site-nav ul { list-style: none; margin: 0; padding: 0; }
    .site-nav a { display: block; padding: 0.5rem 0.75rem; }
    .site-nav ul { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }
  </style>
</head>
<body>
  <header>
    <nav class="site-nav" aria-label="Main">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/sessions">Sessions</a></li>
        <li><a href="/prices">Prices</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>
</body>
</html>`,
            checks: [
              { description: "The stylesheet creates a flex container", selector: "style", text: "display: flex" },
              { description: "Items are spaced with gap", selector: "style", text: "gap:" },
              { description: "Items can wrap onto a new line", selector: "style", text: "flex-wrap: wrap" },
              { description: "Items are centred on the cross axis", selector: "style", text: "align-items: center" },
              { description: "All four links are still in the list", selector: ".site-nav ul li a", min: 4 },
              { description: "Home is still the first link in the HTML", selector: ".site-nav li:first-child a[href=\"/\"]" },
            ],
            hints: [
              "Flexbox goes on the parent of the items you want in a row. Here the items are the li elements, so the rule goes on the ul.",
              "flex-wrap: wrap lets items move to a new line; gap adds space between items without margins on each one.",
              "In a row, the cross axis is vertical, so align-items: center lines the items up along their middles.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A container has `display: flex; flex-direction: column; justify-content: center;`. The developer expected the items to be centred horizontally, but they are centred vertically instead.",
              prompt: "Which property should they use to centre the items horizontally?",
              options: [
                "align-items: center",
                "text-align: center",
                "justify-content: center (it is already correct)",
                "margin: 0 auto on the flex container",
              ],
              answer: 0,
              feedback: [
                "Correct: in a column, the cross axis is horizontal, and align-items works on the cross axis.",
                "text-align centres inline text inside each item, not the items themselves.",
                "In a column, justify-content works vertically, which is the behaviour they saw.",
                "Auto margins on the container centre the container inside its parent (when it has a width), not the items inside it.",
              ],
              explain: "justify-content follows the main axis and align-items the cross axis. A column turns the main axis vertical.",
            },
            {
              type: "single",
              prompt: "Why is using `order` to move the last link to the front of a navigation bar risky?",
              options: [
                "Tab order and screen readers still follow the HTML order",
                "order also moves the link in the tab order, so keyboard users skip the first link",
                "The order property only works in Grid containers, not in Flexbox containers",
                "It hides the moved link from screen readers until the page is reloaded",
              ],
              answer: 0,
              feedback: [
                "Correct: the visual order changes but focus and reading order don't, so tabbing would start with the visually second link and jump to the first one later.",
                "order changes only the visual position; the tab order still follows the HTML, which is exactly why the two disagree.",
                "order works in both Flexbox and Grid.",
                "The link is still exposed to screen readers; only its visual position changes.",
              ],
              explain: "Reordering with CSS changes only the visual order. Change the HTML when the logical order should change.",
            },
          ],
          takeaways: [
            "Flexbox lays out items in one dimension: a row or a column.",
            "justify-content aligns on the main axis and align-items on the cross axis, whichever way they run.",
            "Use gap for spacing, flex: 1 to fill space and flex-wrap: wrap for narrow screens.",
            "Don't let visual order and HTML order disagree.",
          ],
          resources: [
            { title: "web.dev: Flexbox", url: "https://web.dev/learn/css/flexbox", note: "Interactive Flexbox guide" },
          ],
        },
        {
          id: "grid-layout",
          title: "Layout with Grid, and choosing between Grid and Flexbox",
          objectives: [
            "Define columns and rows with grid-template-columns, fr and repeat",
            "Build a responsive card grid that needs no media queries",
            "Choose Grid or Flexbox for a given layout problem",
          ],
          body: `**CSS Grid** lays out items in **two dimensions** at once: rows and columns. Where Flexbox asks "how should these items share a line?", Grid asks "what are the rows and columns, and where does each item go?"

## A first grid

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
\`\`\`

The direct children of \`.gallery\` are placed into three columns, filling each row from left to right and starting a new row automatically. Every item in a column lines up with the items above and below it, which is the key difference from wrapped Flexbox.

## The fr unit and repeat()

\`fr\` means "a fraction of the free space". \`1fr 1fr 1fr\` makes three equal columns. \`2fr 1fr\` makes the first column twice as wide as the second. Because \`fr\` divides the space left *after* gaps and fixed-size columns, you don't have to do any percentage arithmetic with gaps.

\`repeat()\` saves typing: \`repeat(3, 1fr)\` is the same as \`1fr 1fr 1fr\`. You can mix fixed and flexible tracks too: \`grid-template-columns: 15rem 1fr\` gives a fixed sidebar and a main column that takes the rest.

## A responsive grid without media queries

This pattern is worth learning by heart:

\`\`\`css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
  gap: 1rem;
}
\`\`\`

Read it from the inside out:

- \`minmax(A, 1fr)\` means each column is at least A wide and at most an equal share of the space.
- \`min(15rem, 100%)\` makes A equal to 15rem, unless the container is narrower than that, in which case it is the container's full width. This stops a single column from overflowing on a very narrow phone.
- \`repeat(auto-fit, ...)\` creates as many columns as fit.

On a wide screen you get four or five columns; on a phone, one. The browser does the calculation as the window resizes.

## Named areas for page layouts

For a whole page, you can name regions and draw the layout in text:

\`\`\`css
.page {
  display: grid;
  grid-template-columns: 15rem 1fr;
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
  gap: 1rem;
}
.page > header { grid-area: header; }
.page > nav    { grid-area: nav; }
.page > main   { grid-area: main; }
.page > footer { grid-area: footer; }
\`\`\`

The header and footer span both columns, and the nav and main sit side by side. To stack everything on a small screen, you redefine \`grid-template-areas\` and the columns in a media query, which you'll meet in the next module. The HTML doesn't change. As with Flexbox, keep the visual arrangement consistent with the HTML order, so keyboard and screen reader users meet content in a sensible sequence.

To make one item span the full width of a grid, use \`grid-column: 1 / -1\`. Lines are numbered from 1 at the start, and -1 counts from the end.

## Grid or Flexbox?

:::warning Misconception: "Grid replaced Flexbox" (or "Flexbox is enough for everything")
They solve different problems, and real pages use both, often nested. A grid of cards can contain cards whose insides are laid out with Flexbox.
:::

A useful rule of thumb:

- **Content out: Flexbox.** You have some items and want them to share a line, sized mostly by their content: a nav bar, a set of tags, a button with an icon. Items in different rows don't need to line up.
- **Layout in: Grid.** You know the structure you want, rows and columns that things should align to: a page skeleton, a gallery, a form with labels in one column and fields in another.

When you catch yourself fighting Flexbox to make wrapped items line up into columns, switch to Grid. When you find yourself defining a one-row grid just to put items side by side, Flexbox is usually simpler.`,
          keyTerms: [
            { term: "Grid track", definition: "A single row or column of a grid." },
            { term: "fr unit", definition: "A fraction of the free space in a grid container, after gaps and fixed tracks." },
            { term: "minmax()", definition: "A function that sets a track's minimum and maximum size." },
            { term: "grid-template-areas", definition: "A property that names regions of a grid so items can be placed by name." },
          ],
          exercise: {
            type: "classify",
            title: "Flexbox or Grid?",
            prompt: "For each layout task, choose the tool that fits most naturally.",
            categories: ["Flexbox", "Grid"],
            items: [
              { text: "A toolbar of buttons in a single row, with a gap between them", category: "Flexbox" },
              { text: "An icon vertically centred beside a text label inside a button", category: "Flexbox" },
              { text: "A set of tags of different widths that wrap onto new lines", category: "Flexbox" },
              { text: "A photo gallery where thumbnails line up in both rows and columns", category: "Grid" },
              { text: "A page with a header and footer across the top and bottom, and a sidebar beside the main content", category: "Grid" },
              { text: "A form where all labels share one column and all fields share another", category: "Grid" },
            ],
            explain: "Flexbox suits one-dimensional arrangements sized by their content: toolbars, icon-and-label pairs and wrapping tags. Grid suits layouts where items must align in rows and columns at the same time: galleries, page skeletons and two-column forms. Either tool can be forced to do the other's job, but the result is usually more code and more fragile.",
          },
          check: [
            {
              type: "single",
              prompt: "A grid container is 600px wide with `grid-template-columns: 200px 1fr 1fr` and no gap. How wide is each 1fr column?",
              options: ["200px", "300px", "400px", "133px"],
              answer: 0,
              feedback: [
                "Correct: the fixed column takes 200px, leaving 400px of free space, shared equally by two 1fr columns.",
                "That would split all 600px between two columns, ignoring the fixed 200px column.",
                "400px is the total free space, shared by two columns.",
                "That divides 400px by three, but only two columns use fr.",
              ],
              explain: "fr divides the space left after fixed-size tracks (and gaps) have been subtracted.",
            },
            {
              type: "short",
              prompt: "A developer has built a row of product cards with Flexbox and flex-wrap. The cards in the last row are wider than the cards above them, and the client wants all cards to line up in neat columns. What would you recommend, and why?",
              modelAnswer:
                "Switch the card container to CSS Grid, for example with grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)). Each line of a wrapped flex container is sized independently, so the last row's items stretch to fill their line. Grid defines columns that every row shares, so all cards line up.",
              keyPoints: [
                "Recommend Grid for the card container",
                "Wrapped flex lines are sized independently, so items don't align across rows",
                "Grid columns are shared by every row, so cards line up",
              ],
            },
          ],
          takeaways: [
            "Grid lays out items in rows and columns at the same time.",
            "fr shares free space; repeat(auto-fit, minmax(...)) builds responsive grids without media queries.",
            "Named grid areas describe page layouts in readable text.",
            "Use Flexbox for content-sized items on one axis and Grid for structures that must align in two.",
          ],
          resources: [
            { title: "web.dev: Grid", url: "https://web.dev/learn/css/grid", note: "Interactive Grid guide" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Two columns are floated left, side by side. Each has `width: 50%; padding: 1rem;` and the default box-sizing. What happens?",
            options: [
              "Together they exceed the container, so the second column wraps",
              "They fit exactly, because padding is inside the width by default",
              "The padding is ignored because the width is a percentage",
              "The browser shrinks the padding automatically so that both columns fit",
            ],
            answer: 0,
            feedback: [
              "Correct: under content-box, each column is 50% plus 2rem of padding, so together they exceed 100% and the second column wraps or overflows.",
              "That is how border-box behaves, not the default content-box.",
              "Padding is applied regardless of how width is expressed.",
              "Browsers don't adjust padding to make boxes fit.",
            ],
            explain: "With the default content-box, padding and border are added outside the width. box-sizing: border-box fixes this.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Complete the reset so that width includes padding and border for every element.",
            code: `*, *::before, *::after {
  box-sizing: ____;
}`,
            accept: ["border-box"],
            explain: "border-box makes width and height include padding and border, which makes sizes predictable.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This search bar should show the input filling the remaining space beside the button. Instead, the input stays at its narrow default width. Click the line with the bug.",
            code: `.search-bar {
  display: block;
  gap: 0.5rem;
}
.search-bar input {
  flex: 1;
}`,
            answerLine: 2,
            fix: "  display: flex;",
            explain: "flex: 1 only works on children of a flex container. With display: block the container isn't a flex container, so the input and button follow normal flow at their default sizes and flex is ignored.",
          },
          {
            type: "scenario",
            scenario: "A team is building a dashboard page: a header across the top, a navigation column on the left, a main area, and a footer across the bottom. Inside the header, a logo and three buttons should sit in a row with space between them.",
            prompt: "Which combination fits best?",
            options: [
              "Grid for the page skeleton, Flexbox for the items inside the header",
              "Flexbox for everything, because one layout system is easier to maintain",
              "A table for the page skeleton, Flexbox for the header",
              "Grid for everything, including the logo and buttons",
            ],
            answer: 0,
            feedback: [
              "Correct: the page is a two-dimensional structure (Grid), and the header contents are a single row of items (Flexbox).",
              "Flexbox can approximate a page layout, but aligning a sidebar and main area across rows is what Grid is built for. Using both is normal and not harder to maintain.",
              "Tables are for data. A layout table gives screen readers false structure.",
              "Grid could do the header, but a single row of content-sized items is simpler with Flexbox.",
            ],
            explain: "Use Grid for layouts that need rows and columns, Flexbox for items along one axis, and nest them freely.",
          },
          {
            type: "fill",
            prompt: "In a flex container with the default flex-direction: row, the property that aligns items vertically (on the cross axis) is ____.",
            accept: ["align-items", "align-items: center"],
            explain: "align-items works on the cross axis, which is vertical when the main axis is a row.",
          },
          {
            type: "multi",
            prompt: "In which situations do margins NOT collapse? Select all that apply.",
            options: [
              "Between items inside a flex container",
              "Between items inside a grid container",
              "Between two ordinary paragraphs, one after the other",
              "Between the left and right margins of side-by-side inline-block elements",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: margins of flex items never collapse.",
              "Correct: margins of grid items never collapse.",
              "These do collapse: adjacent block siblings in normal flow are the classic case.",
              "Correct: horizontal margins never collapse.",
            ],
            explain: "Collapse only affects vertical margins of blocks in normal flow; flex and grid items and horizontal margins are never collapsed.",
          },
        ],
      },
    },
    {
      id: "responsive-accessible-quality",
      title: "Responsive design, accessibility and quality",
      summary: "Make pages work from a 320-pixel phone upwards, usable with a keyboard and comfortable for people sensitive to motion, then check them with a validator and a repeatable test routine.",
      lessons: [
        {
          id: "responsive-design",
          title: "Responsive, mobile-first design",
          objectives: [
            "Explain what the viewport meta tag does and write it correctly",
            "Write mobile-first CSS with min-width media queries",
            "Make images and layouts fluid so content reflows at 320 pixels wide",
          ],
          body: `People will read your page on phones, tablets, laptops and large monitors, at different zoom levels and font sizes. **Responsive design** means building one page that adapts to all of them, rather than separate versions for separate devices.

## Step 1: the viewport meta tag

Without instructions, mobile browsers assume a page was designed for a desktop screen. They lay it out at a wide virtual width and then shrink the result to fit the phone, so text becomes tiny and users have to pinch and zoom. One line in the \`<head>\` tells the browser to use the device's real width instead:

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`

Every responsive page needs it. Without it, your media queries won't behave as expected on phones, because the browser reports the wide virtual width rather than the screen's.

:::warning Never disable zoom
Some templates add \`maximum-scale=1\` or \`user-scalable=no\` to the viewport tag. That stops people from zooming in, which many low-vision users depend on. WCAG requires that text can be resized up to 200% without loss of content or function. Leave zoom alone.
:::

## Step 2: fluid by default

Most of a responsive layout comes from not fighting the browser. Block elements already fill the available width; problems appear when you give things fixed pixel widths.

\`\`\`css
img, video {
  max-width: 100%;  /* never wider than the container */
  height: auto;     /* keep the proportions */
}

.content {
  max-width: 40rem;   /* comfortable line length on big screens */
  margin-inline: auto; /* centre it */
  padding-inline: 1rem;
}
\`\`\`

\`max-width\` instead of \`width\` is the key move: the element can shrink on a narrow screen but stops growing on a wide one. Flexbox with wrapping and Grid with \`auto-fit\`, from the previous module, add a lot of flexibility before you write a single media query.

## Step 3: mobile-first media queries

A **media query** applies CSS only when a condition is true. **Mobile-first** means writing your base styles for the smallest screen, then adding enhancements as more space becomes available, using \`min-width\`:

\`\`\`css
/* Base: one column, for every screen */
.page { display: grid; gap: 1rem; }

/* When there is room, add a sidebar */
@media (min-width: 48em) {
  .page { grid-template-columns: 15rem 1fr; }
}
\`\`\`

Why build from small to large? The small-screen layout is usually the simplest: one column, things stacked. Adding columns as space grows is easier to reason about than starting with a complex desktop layout and undoing parts of it with \`max-width\` queries. It also makes sure the narrowest screens always get a working layout, even if a query fails to match.

Using \`em\` in media queries means the breakpoint moves if the user has a larger default font size, so the layout switches to one column when their bigger text would otherwise be squeezed.

:::warning Misconception: "Breakpoints should match popular phone and tablet sizes"
Device sizes change every year. Choose breakpoints where *your content* starts to look wrong. Narrow the browser window slowly, and when a line gets too long or a layout gets cramped, that is your breakpoint.
:::

## The 320-pixel test

WCAG's **Reflow** criterion asks that content can be read without scrolling in two directions at a width equivalent to 320 CSS pixels. That width is also what you get on a 1280-pixel-wide window zoomed to 400%, which is how many low-vision users browse. So the 320-pixel test isn't only about small phones.

To test, open your browser's developer tools and use the responsive or device mode to set the width to 320 pixels, or zoom a desktop window to 400%. Then look for:

- Content cut off or hidden.
- A horizontal scrollbar on the whole page. (Wide content such as data tables or maps may scroll on its own, inside a container.)
- Text overlapping other text, often caused by fixed heights.

Common causes are fixed widths in pixels, \`width: 100vw\`, long unbroken strings such as URLs (fix with \`overflow-wrap: anywhere\` on the text), and images without \`max-width: 100%\`.

## Targets big enough to tap

On touch screens, small links and buttons are easy to miss. WCAG 2.2 added success criterion **2.5.8 Target Size (Minimum)** (level AA): anything people click or tap should be at least **24 by 24 CSS pixels**. Smaller targets pass only under listed exceptions, for example when they are spaced so that a 24-pixel circle centred on each one doesn't overlap another target, or when the link sits inside a sentence. Padding is the easiest fix, because it enlarges the clickable area without changing the text:

\`\`\`css
.site-nav a { display: inline-block; padding: 0.5rem 0.75rem; }
\`\`\`

## Responsive images

\`max-width: 100%\` makes an image fit, but a phone may still download a huge file. The \`srcset\` and \`sizes\` attributes let you list several versions of the image and let the browser choose an appropriate one for the screen. That is an optimisation you can add later; fitting the layout comes first.`,
          keyTerms: [
            { term: "Viewport meta tag", definition: "A meta element telling mobile browsers to lay out the page at the device's width." },
            { term: "Mobile-first", definition: "Writing base CSS for small screens, then adding layout for larger screens with min-width media queries." },
            { term: "Breakpoint", definition: "A width at which a media query changes the layout." },
            { term: "Reflow", definition: "The WCAG requirement that content works at 320 CSS pixels wide without scrolling in two directions." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make a profile card responsive",
            prompt: `This page was built for desktops only. Make it responsive:

- add a viewport meta tag with \`content="width=device-width, initial-scale=1"\` to the head, and don't disable zoom
- replace the fixed-width image rule with a fluid one (\`max-width: 100%\` and \`height: auto\`)
- rewrite the media query mobile-first: remove the fixed 600px column, use base styles for one column, and add the second column in a \`min-width\` media query
- keep the image's meaningful alt text

The checks look for the viewport tag without zoom disabled, the fluid image rule with the fixed \`width: 600px\` gone, the fixed \`600px\` column gone, a \`min-width\` media query in place of the \`max-width: 700px\` one, and the alt text. Write each declaration with a space after the colon so the checks can read it. The CSS checks only look for text in your stylesheet, so a pass does not prove the page works. Open it in a browser and compare it with the solution.`,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam Okafor | Profile</title>
  <style>
    img { width: 600px; }
    .profile { display: grid; grid-template-columns: 600px 1fr; gap: 1rem; }
    @media (max-width: 700px) {
      .profile { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <main class="profile">
    <img src="sam.jpg" alt="Sam Okafor smiling, holding a cycling helmet">
    <div>
      <h1>Sam Okafor</h1>
      <p>I build accessible websites for community groups.</p>
    </div>
  </main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sam Okafor | Profile</title>
  <style>
    img { max-width: 100%; height: auto; }
    .profile { display: grid; gap: 1rem; }
    @media (min-width: 45em) {
      .profile { grid-template-columns: 1fr 2fr; }
    }
  </style>
</head>
<body>
  <main class="profile">
    <img src="sam.jpg" alt="Sam Okafor smiling, holding a cycling helmet">
    <div>
      <h1>Sam Okafor</h1>
      <p>I build accessible websites for community groups.</p>
    </div>
  </main>
</body>
</html>`,
            checks: [
              { description: "A viewport meta tag sets width=device-width", selector: "meta[name=\"viewport\"][content*=\"width=device-width\"]" },
              { description: "Zoom is not disabled", selector: "meta[name=\"viewport\"][content*=\"user-scalable=no\"], meta[name=\"viewport\"][content*=\"user-scalable=0\"], meta[name=\"viewport\"][content*=\"maximum-scale=1\"]", min: 0, max: 0 },
              { description: "The fixed 600px image width has been removed", selector: "style", text: "width: 600px", min: 0, max: 0 },
              { description: "The fixed 600px grid column has been removed", selector: "style", text: "grid-template-columns: 600px", min: 0, max: 0 },
              { description: "Images are fluid (max-width: 100%)", selector: "style", text: "max-width: 100%" },
              { description: "The style element contains a media query", selector: "style", text: "@media" },
              { description: "The media query is mobile-first (uses min-width)", selector: "style", text: "min-width" },
              { description: "The desktop-first max-width: 700px query has been removed", selector: "style", text: "max-width: 700px", min: 0, max: 0 },
              { description: "The image keeps non-empty alt text", selector: "img", attr: { name: "alt", nonEmpty: true } },
            ],
            hints: [
              "The viewport tag goes inside <head>, next to the charset tag.",
              "Mobile-first: put the one-column layout in the base rule, and use @media (min-width: ...) to add columns.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A page looks tiny on phones, as if a desktop page had been shrunk, and its media queries never seem to apply. What is the most likely cause?",
              options: [
                "The viewport meta tag is missing",
                "The images have no alt text",
                "The CSS uses rem units",
                "The page has more than one h2",
              ],
              answer: 0,
              feedback: [
                "Correct: without it, mobile browsers lay the page out at a wide virtual width and scale it down, so narrow-screen queries don't match.",
                "Missing alt text is an accessibility problem but doesn't affect the layout width.",
                "rem units help responsiveness; they don't cause shrinking.",
                "Headings don't affect how the viewport is sized.",
              ],
              explain: "The viewport meta tag tells mobile browsers to use the device width; without it, pages render at a desktop-like width.",
            },
            {
              type: "multi",
              prompt: "Which of these commonly cause horizontal scrolling at 320 pixels wide? Select all that apply.",
              options: [
                "An image with width: 600px",
                "An image with max-width: 100%",
                "A long unbroken URL in a paragraph",
                "A paragraph with max-width: 40rem",
              ],
              answers: [0,2],
              feedback: [
                "Yes: a fixed 600px image is wider than the screen.",
                "No: max-width: 100% stops the image growing wider than its container, which is the usual fix for overflowing images.",
                "Yes: the browser can't break it, so it pushes past the edge. overflow-wrap: anywhere fixes it.",
                "No: max-width only limits growth; the paragraph can still shrink to fit.",
              ],
              explain: "Fixed widths and unbreakable strings cause overflow; max-width lets elements shrink to fit.",
            },
          ],
          takeaways: [
            "Every responsive page needs the viewport meta tag, and must never disable zoom.",
            "Start fluid: max-width instead of width, and img { max-width: 100%; height: auto; }.",
            "Write base styles for small screens and add layout with min-width media queries.",
            "Test at 320 pixels wide (or 400% zoom) for content that is cut off or scrolls sideways.",
          ],
          resources: [
            { title: "W3C WAI: Understanding Reflow", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", note: "The reasoning behind the 320 CSS pixel requirement" },
            { title: "web.dev: Learn Responsive Design", url: "https://web.dev/learn/design", note: "A free course on responsive techniques" },
          ],
        },
        {
          id: "keyboard-focus-and-motion",
          title: "Keyboard access, focus and motion",
          objectives: [
            "Make every interactive element reachable and usable with a keyboard",
            "Style a clear focus indicator with :focus-visible",
            "Respect the prefers-reduced-motion setting",
          ],
          body: `Many people never use a mouse: people with motor impairments who use a keyboard or switch device, screen reader users, and power users who simply prefer keys. If something on your page can only be done with a mouse, those people can't do it.

## How keyboard users move around

- **Tab** moves to the next interactive element, and **Shift+Tab** to the previous one.
- **Enter** activates links and buttons. **Space** activates buttons and toggles checkboxes.
- **Arrow keys** move within groups such as radio buttons and select menus.

The elements that are focusable by default are the interactive ones: links with an \`href\`, buttons, and form fields. They also come with the right keyboard behaviour built in. The **tab order** follows the order of elements in the HTML, which is another reason to keep visual order and source order the same.

## The fake button problem

\`\`\`html
<!-- Works with a mouse only -->
<div class="btn" onclick="subscribe()">Subscribe</div>

<!-- Works for everyone -->
<button type="button" onclick="subscribe()">Subscribe</button>
\`\`\`

The \`div\` can't receive focus, ignores Enter and Space, and is announced as plain text. Making it accessible by hand would take a \`role\`, a \`tabindex\` and key-handling code, and it would still be easy to get wrong. The \`<button>\` gives you all of it for free, and you can style it to look however you want.

**\`tabindex\`** controls focus directly. \`tabindex="0"\` adds an element to the tab order in its natural position, and \`tabindex="-1"\` makes it focusable by script but not by Tab. Avoid positive values such as \`tabindex="3"\`: they jump the element ahead of everything else and make the order very hard to maintain.

## Visible focus

A keyboard user needs to see where focus is, the way a mouse user sees their pointer. Browsers draw a default focus outline, and WCAG requires a visible focus indicator at level AA.

:::warning Misconception: "Remove the outline because it looks ugly"
\`*:focus { outline: none; }\` is one of the most harmful lines of CSS ever written, because it leaves keyboard users guessing where they are. If you dislike the default outline, replace it with a better one, never with nothing.
:::

The \`:focus-visible\` pseudo-class makes this easy. It matches when the browser decides focus should be shown, such as when the user is navigating with a keyboard, and usually not when a button is clicked with a mouse:

\`\`\`css
:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}
\`\`\`

Make the indicator thick enough to notice and strongly contrasting with the colours around it. WCAG 2.2 also requires that a focused element isn't completely hidden behind things like sticky headers or cookie banners.

## Skip links

On every page load, a keyboard user would otherwise have to tab through the whole header and navigation before reaching the content. A **skip link**, the first link on the page, jumps straight to the main content:

\`\`\`html
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header>...</header>
  <main id="main">...</main>
</body>
\`\`\`

\`\`\`css
.skip-link { position: absolute; left: -999em; }
.skip-link:focus { left: 1rem; top: 1rem; }
\`\`\`

The link is moved off-screen until it receives focus, then appears. It stays available to screen readers throughout, unlike \`display: none\`, which would remove it for everyone.

## Reduced motion

Animations such as parallax scrolling, large zooming transitions and auto-playing movement can cause dizziness and nausea for people with vestibular (inner ear and balance) disorders. Operating systems have a setting to reduce motion, and CSS can read it:

\`\`\`css
.hero { animation: slide-in 600ms ease-out; }

@media (prefers-reduced-motion: reduce) {
  .hero { animation: none; }
  html { scroll-behavior: auto; }
}
\`\`\`

Reducing motion doesn't have to mean removing all feedback. A quick fade or colour change is usually fine; large movement across the screen is what to avoid.

## A keyboard test you can do now

Put your mouse aside and press Tab from the top of your page. Can you see where focus is at every step? Does the order make sense? Can you reach and operate every link, button and field, and can you get out of every component you get into? This two-minute test finds more real problems than many automated tools.`,
          keyTerms: [
            { term: "Tab order", definition: "The sequence in which elements receive focus when pressing Tab; it follows the HTML order." },
            { term: ":focus-visible", definition: "A pseudo-class that matches a focused element when the browser decides focus should be visibly shown." },
            { term: "Skip link", definition: "A link at the start of the page that jumps keyboard users past repeated navigation to the main content." },
            { term: "prefers-reduced-motion", definition: "A media feature that is true when the user has asked their system to minimise animation." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make a page keyboard-friendly",
            prompt: `This page can only be used with a mouse, hides the focus outline and animates regardless of user settings. Fix it so that:

- the first element in the body is a skip link, \`<a href="#main">\`, and the \`<main>\` has \`id="main"\`
- the fake \`div\` button becomes a real \`<button type="button">\`, and no \`div\` or \`span\` has an \`onclick\`
- the \`outline: none\` rule is deleted and replaced with a \`:focus-visible\` rule that draws a clear outline
- the animation is switched off inside a \`@media (prefers-reduced-motion: reduce)\` rule

Write each declaration and the media query with a space after the colon, as in the lesson, so the automatic checks can read them. The CSS checks only look for text in your stylesheet, so a pass does not prove the page works. Open it in a browser, test it with the keyboard and the reduce motion setting, and compare it with the solution.`,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Newsletter | Riverside Library</title>
  <style>
    *:focus { outline: none; }
    .banner { animation: slide-in 800ms ease-out; }
    @keyframes slide-in { from { transform: translateX(-100%); } }
  </style>
</head>
<body>
  <header>
    <nav><a href="/">Home</a> <a href="/events">Events</a></nav>
  </header>
  <main>
    <h1 class="banner">Get our monthly newsletter</h1>
    <div class="btn" onclick="subscribe()">Subscribe</div>
  </main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Newsletter | Riverside Library</title>
  <style>
    .skip-link { position: absolute; left: -999em; }
    .skip-link:focus { left: 1rem; top: 1rem; }
    :focus-visible { outline: 3px solid #0066cc; outline-offset: 2px; }
    .banner { animation: slide-in 800ms ease-out; }
    @keyframes slide-in { from { transform: translateX(-100%); } }
    @media (prefers-reduced-motion: reduce) {
      .banner { animation: none; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header>
    <nav><a href="/">Home</a> <a href="/events">Events</a></nav>
  </header>
  <main id="main">
    <h1 class="banner">Get our monthly newsletter</h1>
    <button type="button" onclick="subscribe()">Subscribe</button>
  </main>
</body>
</html>`,
            checks: [
              { description: "The first element in the body is a skip link to #main", selector: "body > a[href=\"#main\"]:first-child" },
              { description: "The main element has id=\"main\"", selector: "main#main" },
              { description: "The page has a real button with type=\"button\"", selector: "main button[type=\"button\"]" },
              { description: "No div or span has an onclick handler", selector: "div[onclick], span[onclick]", min: 0, max: 0 },
              { description: "The outline: none rule has been removed", selector: "style", text: "outline: none", min: 0, max: 0 },
              { description: "No outline:none rule is left, even written without a space", selector: "style", text: "outline:none", min: 0, max: 0 },
              { description: "A :focus-visible rule is defined", selector: "style", text: ":focus-visible" },
              { description: "A media query uses prefers-reduced-motion: reduce", selector: "style", text: "prefers-reduced-motion: reduce" },
              { description: "The stylesheet switches the animation off with animation: none", selector: "style", text: "animation: none" },
            ],
            hints: [
              "Put <a href=\"#main\">Skip to main content</a> straight after <body>, before the header.",
              "Delete the *:focus line and add :focus-visible { outline: 3px solid #0066cc; }.",
              "Wrap animation: none for .banner in @media (prefers-reduced-motion: reduce) { ... }.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is the best way to make a clickable \"Open menu\" control work with the keyboard?",
              options: [
                "Use a <button> element and style it",
                "Use a <div> with tabindex=\"5\"",
                "Use a <span> with a hover effect",
                "Use a <div> and tell keyboard users to press Enter",
              ],
              answer: 0,
              feedback: [
                "Correct: a button is focusable, responds to Enter and Space, and is announced as a button, all without extra code.",
                "A positive tabindex makes it focusable but jumps it ahead in the tab order, and it still won't respond to Enter or Space without scripting.",
                "Hover effects are invisible to keyboard users, and a span isn't focusable.",
                "Instructions can't make a div focusable or announce it as a button.",
              ],
              explain: "Native interactive elements bring focus, keyboard activation and roles with them. Use them before reaching for tabindex.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Complete the media query so the animation only stops for users who asked their system to reduce motion.",
              code: `@media (prefers-reduced-motion: ____) {
  .hero { animation: none; }
}`,
              accept: ["reduce"],
              explain: "prefers-reduced-motion: reduce matches when the user has turned on their operating system's reduce motion setting.",
            },
          ],
          takeaways: [
            "Everything that works with a mouse must work with Tab, Enter, Space and arrow keys.",
            "Use native links, buttons and form fields; avoid positive tabindex values.",
            "Never remove the focus outline without a replacement; style :focus-visible instead.",
            "Add a skip link, and turn off large animations under prefers-reduced-motion: reduce.",
          ],
          resources: [
            { title: "web.dev: Keyboard focus", url: "https://web.dev/learn/accessibility/focus", note: "Focus order, indicators and skip links" },
          ],
        },
        {
          id: "validating-and-testing",
          title: "Validating and testing your pages",
          objectives: [
            "Use the W3C validator to find and fix HTML errors",
            "Explain what automated tools can and cannot check",
            "Run a short manual test routine before publishing",
          ],
          body: `You have learned many rules in this course. The final skill is checking that a page actually follows them. No single tool does that, so professionals combine a validator, automated checks and a short manual routine.

## The HTML validator

The W3C Markup Validation Service at validator.w3.org checks your HTML against the HTML standard. You can paste code, upload a file or give it a URL. It reports **errors** (the HTML breaks the rules) and **warnings** (something worth a second look).

Typical errors it finds:

- **Duplicate \`id\` values.** IDs must be unique. A duplicate can break \`label\` connections, skip links and \`aria-describedby\`, because they all point to one ID.
- **Elements in places they aren't allowed**, such as a \`<div>\` directly inside a \`<ul>\` or a block element inside a \`<p>\`.
- **Missing required attributes**, such as an \`<img>\` without \`alt\` (the standard allows only a few narrow exceptions).
- **Skipped heading levels**, such as an \`h1\` followed straight by an \`h4\`.
- **Unclosed or stray tags**, the mistakes the browser's parser silently repairs.

Read the first error first. One unclosed element can cause a cascade of follow-on errors, and fixing it often makes several others disappear.

:::warning Misconception: "If the validator passes, the page is accessible"
The validator checks that HTML is well formed, not that it makes sense. It will happily accept \`alt="image"\`, a heading that says nothing useful, grey text with 2:1 contrast, and a "button" made from a link that goes nowhere. Valid HTML is a foundation, not proof of accessibility.
:::

## Automated accessibility checks

Tools such as the Lighthouse panel in Chrome's developer tools, and browser extensions built on accessibility testing engines, scan a page for detectable problems: missing labels, low contrast, missing \`lang\`, empty links and buttons. Use them. They are fast and catch real mistakes.

But they can only test what a computer can measure. A tool can tell that an image has alt text; it can't tell whether the alt text is *right*. It can find a label; it can't tell whether the label makes sense. It can't judge whether the tab order is logical or whether an error message is helpful. A clean automated report means "no detectable problems", not "accessible".

## A manual test routine

This routine takes around fifteen minutes for a small page and finds most of what automated tools miss. Write down what you did and what you found, so you can repeat it after every significant change.

1. **Validate.** Run the page through validator.w3.org and fix every error.
2. **Keyboard only.** Unplug or ignore the mouse. Tab through the whole page. Check that focus is always visible, the order makes sense, the skip link works, and every control can be operated with Enter, Space or arrow keys.
3. **320 pixels wide.** Use your browser's responsive mode, or zoom to 400%. Check that nothing is cut off and the page doesn't scroll sideways.
4. **Text zoom.** Zoom to 200%. Check that nothing overlaps and no text is clipped.
5. **Contrast.** Check every text and background combination with a contrast checker: 4.5:1 for normal text, 3:1 for large text.
6. **Structure.** Use a browser extension or your developer tools to list the headings and landmarks. Do they read like a sensible outline?
7. **Screen reader spot check.** Turn on the screen reader built into your system (VoiceOver on macOS and iOS, Narrator on Windows, TalkBack on Android), or the free NVDA on Windows. Listen to the page title, headings, a link or two and a form field. You don't need to be an expert to notice that a field has no name or an image announces a file name.
8. **Reduced motion.** Turn on your system's reduce motion setting and reload. Large animations should stop.

## Fixing in the right place

When you find a problem, fix it at its source. If a heading looks wrong, fix the level in HTML and the size in CSS. If a control isn't keyboard accessible, switch to the native element rather than adding scripts on top. Each fix you make at the source prevents the same bug on every future page that copies the pattern.`,
          keyTerms: [
            { term: "Validator", definition: "A tool that checks markup against the HTML standard, such as the W3C Markup Validation Service." },
            { term: "Automated accessibility check", definition: "A tool that scans a page for detectable accessibility issues; it cannot judge meaning or usability." },
            { term: "Manual test routine", definition: "A written, repeatable set of checks done by a person, such as keyboard-only and 320-pixel tests." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Fix the validator's errors",
            prompt: `The validator reports several errors on this contact page. The page also has two \`<h1>\` headings, which muddles the outline even though the validator may not flag it. Fix the page so that:

- only **one** element has \`id="email"\` (the input), and the label's \`for\` matches it
- the image has an \`alt\` attribute (the logo links home, so name the destination)
- the list contains only \`<li>\` elements directly inside the \`<ul>\`
- the page has exactly one \`<h1>\``,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact us | Riverside Library</title>
</head>
<body>
<header>
  <a href="/"><img src="logo.svg"></a>
</header>
<main>
  <h1>Contact us</h1>
  <h1>We reply within two working days</h1>
  <ul>
    <div>Phone: 01234 567890</div>
    <li>Post: 1 River Street</li>
  </ul>
  <form>
    <label for="e-mail">Email address</label>
    <input id="email" name="email" type="email">
    <p id="email">We never share your address.</p>
    <button type="submit">Send</button>
  </form>
</main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact us | Riverside Library</title>
</head>
<body>
<header>
  <a href="/"><img src="logo.svg" alt="Riverside Library home page"></a>
</header>
<main>
  <h1>Contact us</h1>
  <p>We reply within two working days.</p>
  <ul>
    <li>Phone: 01234 567890</li>
    <li>Post: 1 River Street</li>
  </ul>
  <form>
    <label for="email">Email address</label>
    <input id="email" name="email" type="email" aria-describedby="email-hint">
    <p id="email-hint">We never share your address.</p>
    <button type="submit">Send</button>
  </form>
</main>
</body>
</html>`,
            checks: [
              { description: "Exactly one element has id=\"email\"", selector: "[id=\"email\"]", min: 1, max: 1 },
              { description: "The email input has id=\"email\"", selector: "input#email" },
              { description: "The label points to the email input", selector: "label[for=\"email\"]" },
              { description: "The logo image has non-empty alt text", selector: "a img", attr: { name: "alt", nonEmpty: true } },
              { description: "The list contains only li children", selector: "ul > :not(li)", min: 0, max: 0 },
              { description: "There is exactly one h1", selector: "h1", min: 1, max: 1 },
            ],
            hints: [
              "Give the hint paragraph a different id, such as email-hint, and link it with aria-describedby if you like.",
              "Change the div inside the list to an li, and the second h1 to a paragraph.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which problems can the W3C HTML validator detect? Select all that apply.",
              options: [
                "Two elements with the same id",
                "An img element with no alt attribute",
                "Alt text that doesn't describe the image correctly",
                "Text colour with too little contrast",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: duplicate IDs are an error in HTML.",
                "Yes: apart from a few narrow exceptions, a missing alt is reported as an error.",
                "No: the validator can see that alt exists, not whether its content is accurate.",
                "No: the validator checks HTML, not colours. Use a contrast checker.",
              ],
              explain: "The validator checks HTML against the standard. Meaning, contrast and usability need other tools and a person.",
            },
            {
              type: "single",
              prompt: "You are about to test a new page. Which check is most worth doing first, and why?",
              options: [
                "Validate the HTML, because parser repairs can distort every later check",
                "Spot check with a screen reader, because it is the most realistic test",
                "Run an automated accessibility check, because a clean report means the page is accessible",
                "Check contrast, because colours are the hardest thing to change later",
              ],
              answer: 0,
              feedback: [
                "Correct: broken HTML changes the DOM in ways you can't see, so fixing it first means later checks test the structure you intended.",
                "Screen reader testing is valuable, but doing it on broken markup can send you chasing problems the validator would have pointed to directly.",
                "Automated checks are useful, but a clean report only means no detectable problems, and broken HTML can still skew what they find.",
                "Colours are usually easy to change in CSS, and contrast doesn't depend on the other checks, so it doesn't need to come first.",
              ],
              explain: "Validate first: once the HTML is well formed, the DOM matches what you wrote, so automated, keyboard, layout and screen reader checks all test the real structure.",
            },
          ],
          takeaways: [
            "The validator catches broken HTML, such as duplicate IDs and missing alt, but not bad meaning.",
            "Automated accessibility tools catch only what can be measured; a clean report isn't proof.",
            "A short, written manual routine (keyboard, 320px, zoom, contrast, screen reader) finds the rest.",
            "Fix problems at their source so the fix carries into future pages.",
          ],
          resources: [
            { title: "W3C Markup Validation Service", url: "https://validator.w3.org/", note: "Validate by URL, file upload or direct input" },
            { title: "W3C WAI: Easy Checks", url: "https://www.w3.org/WAI/test-evaluate/preliminary/", note: "A first review of web accessibility" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            language: "html",
            prompt: "Complete the viewport meta tag so mobile browsers lay out the page at the device's width.",
            code: `<meta name="viewport" content="width=____, initial-scale=1">`,
            accept: ["device-width"],
            explain: "width=device-width tells mobile browsers to use the screen's width instead of a wide virtual desktop width.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "Keyboard users report they can't see where focus is on this site. Click the line causing the problem.",
            code: `a { color: #0066cc; }
a:hover { text-decoration: underline; }
*:focus { outline: none; }
button { font: inherit; }`,
            answerLine: 3,
            fix: ":focus-visible { outline: 3px solid #0066cc; outline-offset: 2px; }",
            explain: "Removing the outline on every focused element leaves keyboard users with no indication of where they are. Replace it with a clear :focus-visible style.",
          },
          {
            type: "scenario",
            scenario: "A developer writes desktop styles first, then adds `@media (max-width: 600px)` rules to undo the sidebar, shrink fonts and hide several elements for phones. The CSS is becoming hard to maintain.",
            prompt: "What approach would make this easier?",
            options: [
              "Start with the one-column layout and add the sidebar with min-width",
              "Add more max-width breakpoints, one for each popular phone screen size",
              "Build a separate mobile site so each version has simpler stylesheets",
              "Use fixed pixel widths so the layout never changes between screen sizes",
            ],
            answer: 0,
            feedback: [
              "Correct: mobile-first base styles plus a min-width media query add complexity as space grows, instead of undoing it as space shrinks.",
              "Device-specific breakpoints multiply the problem and go out of date as devices change.",
              "Two sites double the maintenance and often give mobile users less content.",
              "Fixed widths break on screens narrower than the layout and fail the 320-pixel reflow test.",
            ],
            explain: "Mobile-first CSS starts simple and adds layout with min-width queries, which is easier to reason about and maintain.",
          },
          {
            type: "single",
            prompt: "Why should a skip link be hidden off-screen until focused, rather than with display: none?",
            options: [
              "display: none makes it unfocusable and hidden from screen readers",
              "Off-screen positioning makes the page load faster than display: none does",
              "Browsers don't allow display: none on links",
              "Either works, but off-screen positioning is the newer and preferred convention",
            ],
            answer: 0,
            feedback: [
              "Correct: an element with display: none can't receive focus, so the skip link would never appear or work.",
              "There is no meaningful performance difference.",
              "display: none works on any element, including links; that is exactly why it would hide the link from everyone.",
              "They don't both work: with display: none the link can never be focused, so keyboard users can't use it at all.",
            ],
            explain: "Positioning the link off-screen keeps it focusable; the :focus rule then brings it into view for keyboard users.",
          },
          {
            type: "multi",
            prompt: "A library's events page passes the HTML validator with zero errors, so a colleague wants to publish it without more tests. Which problems could visitors still meet? Select all that apply.",
            options: [
              "A column that is too wide for a phone",
              "Alt text that says only 'image'",
              "A heading outline that jumps from h1 to h4",
              "An img element with no alt attribute",
            ],
            answers: [0,1],
            feedback: [
              "Yes: the validator checks the HTML, not how the layout behaves at 320 pixels wide.",
              "Yes: the validator can see that alt exists, but not that it tells a screen reader user nothing useful.",
              "No: the HTML standard does not allow skipping a level on the way down, and the current W3C validator reports it as an error.",
              "No: apart from a few narrow exceptions, a missing alt is reported as an error, so fix that before you reach zero.",
            ],
            explain: "Validation checks that HTML follows the standard, including heading levels and required attributes. Layout at narrow widths and the meaning of alt text need other tests.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why the 320-pixel width test matters even for people using large desktop monitors.",
            modelAnswer:
              "A 1280-pixel-wide window zoomed to 400% gives the same layout width as 320 CSS pixels, and many people with low vision browse zoomed in like this. If content is cut off or needs sideways scrolling at that width, it fails them as well as people on small phones. WCAG's Reflow criterion uses this width for that reason.",
            keyPoints: [
              "400% zoom on a 1280px window equals 320 CSS pixels",
              "Low-vision users often browse at high zoom",
              "Content must not be cut off or need two-direction scrolling (WCAG Reflow)",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Build and publish an accessible personal profile page",
    brief: `Build a one-page personal profile or portfolio that introduces you, lists your skills and projects, and lets visitors contact you. Then publish it at a public URL.

The audience is anyone who might look you up: a recruiter on a phone, a collaborator on a laptop, a screen reader user, someone who navigates with a keyboard, someone browsing at 400% zoom. Your page must work for all of them. That is the whole point of the project: not a flashy design, but a page that is well structured, readable, responsive and tested.

You will write the HTML and CSS by hand, with no frameworks or page builders, using everything from this course: semantic structure, meaningful alt text, a data table, an accessible form, a clean cascade, the box model, Flexbox and Grid, mobile-first media queries, visible focus and reduced motion. Keep a short **test log**: a text file or a section of your README listing each test you ran, what you found and what you fixed.

Publish the finished page on any static hosting service; GitHub Pages is a free option, covered in [Git and GitHub](#/course/git-and-github). A static host can't process form submissions, so either connect your form to a form-handling service or say clearly on the page that it is a demonstration and give another way to contact you.`,
    requirements: [
      "The page is a single HTML document with a doctype, lang on the html element, a UTF-8 charset, the viewport meta tag (without disabling zoom) and a unique, descriptive title",
      "The page uses header, nav, exactly one main and footer, and starts with a working skip link to the main content",
      "The heading outline has exactly one h1 (your name or the page's subject), an h2 for each section, and no skipped levels",
      "At least one informative image has meaningful alt text and width and height attributes; any decorative image has alt=\"\"",
      "Skills are marked up as a list, and one set of facts that has real rows and columns, such as a timeline of projects with dates, role and tools, is in a data table with a caption and th cells with scope",
      "A contact form has visible labels connected by for and id, an email field with type=\"email\" and required, a hint connected with aria-describedby, and a real submit button",
      "All styles are in an external stylesheet that uses a border-box reset, rem font sizes, Flexbox for the navigation, Grid for at least one section and at least one min-width media query",
      "All text meets WCAG AA contrast (4.5:1 normal, 3:1 large), focus is clearly visible with :focus-visible, and any animation is disabled under prefers-reduced-motion: reduce",
      "The page has no horizontal scrolling at 320 CSS pixels wide and no clipped or overlapping text at 200% zoom",
      "The W3C validator reports zero errors, and the page is published at a public URL",
    ],
    milestones: [
      {
        id: "plan-content",
        title: "Plan the content and outline",
        description: "Write the text for every section first, then sketch the heading outline and landmarks before writing any HTML.",
        checks: [
          "You have written the About, Skills, Projects and Contact text in plain language",
          "Your outline lists one h1 and an h2 per section, with no skipped levels",
          "You have decided which images are informative and drafted their alt text",
        ],
      },
      {
        id: "semantic-html",
        title: "Write the semantic HTML",
        description: "Build the full page in HTML only, with no CSS yet, so you can judge the structure on its own.",
        checks: [
          "The unstyled page reads in a sensible order from top to bottom",
          "header, nav, main and footer are present, with one main and a skip link as the first element in the body",
          "The data table has a caption and th cells with scope=\"col\" and scope=\"row\"",
          "The W3C validator reports zero errors on the HTML",
        ],
      },
      {
        id: "accessible-form",
        title: "Build the contact form",
        description: "Add the contact form with labels, appropriate input types, a hint and a clear note on how messages are handled.",
        checks: [
          "Clicking each label focuses its field",
          "The email field uses type=\"email\" and required, and its hint is connected with aria-describedby",
          "The form can be filled in and submitted using only the keyboard",
          "The page states whether the form really sends messages, with another way to get in touch if not",
        ],
      },
      {
        id: "style-and-layout",
        title: "Style the page mobile-first",
        description: "Write the external stylesheet, starting with a one-column layout for small screens and adding columns with min-width media queries.",
        checks: [
          "The stylesheet starts with a border-box reset and uses rem for font sizes",
          "The navigation is laid out with Flexbox and at least one section uses Grid",
          "A :focus-visible style gives a clear, high-contrast focus indicator",
          "Any animation or smooth scrolling is switched off under prefers-reduced-motion: reduce",
        ],
      },
      {
        id: "test-and-publish",
        title: "Test, fix and publish",
        description: "Run every test case, record the results in your test log, fix what fails, and publish the page.",
        checks: [
          "Your test log records each test case, what you found and what you changed",
          "Every test case passes on the published URL, not just on your computer",
          "The validator reports zero errors when given the published URL",
        ],
      },
    ],
    testCases: [
      {
        name: "Keyboard-only navigation",
        steps: "Load the published page and put the mouse aside. Press Tab from the top. Activate the skip link with Enter. Continue tabbing through every link and form field, fill in the form and submit it with the keyboard.",
        expected: "The skip link appears on first Tab and moves focus to the main content. Focus is clearly visible on every element, moves in the same order as the content on screen, and every link, field and button can be reached and operated. Focus is never hidden behind other content.",
      },
      {
        name: "320 pixel width",
        steps: "Open the browser's developer tools, switch to responsive mode and set the width to 320 pixels. Scroll through the entire page. Repeat by zooming a desktop window to 400%.",
        expected: "The page shows a single column. Nothing is cut off, no text overlaps, and the page does not scroll horizontally (a wide table may scroll inside its own container).",
      },
      {
        name: "Colour contrast",
        steps: "Use a contrast checker, such as the one in your browser's developer tools, on every text colour against every background it appears on, including links, buttons, hover states and the focus indicator.",
        expected: "Normal text is at least 4.5:1, large text (at least 24px, or about 18.7px bold) is at least 3:1, and input borders and the focus indicator are at least 3:1 against the colours next to them (WCAG 1.4.11 Non-text Contrast).",
      },
      {
        name: "HTML validation",
        steps: "Enter the published URL into the W3C Markup Validation Service at validator.w3.org and run the check.",
        expected: "The validator reports zero errors. Any warnings have been read and either fixed or noted in the test log with a reason.",
      },
      {
        name: "Structure and screen reader spot check",
        steps: "List the page's headings and landmarks using your developer tools or an accessibility extension. Then turn on your system's screen reader and listen to the page title, the headings, the image, the table and the email field.",
        expected: "The headings form a logical outline with one h1. The landmarks are header, navigation, main and footer. The image's alt text is meaningful, table cells are announced with their headers, and the email field is announced with its label, required state and hint.",
      },
      {
        name: "Text zoom and reduced motion",
        steps: "Zoom the page to 200% and read through it. Then turn on your operating system's reduce motion setting and reload the page.",
        expected: "At 200% zoom nothing is clipped or overlapping. With reduce motion on, no large animations or smooth scrolling play.",
      },
    ],
    rubric: [
      {
        criterion: "Semantic HTML structure",
        levels: {
          excellent: "Landmarks, headings, lists, table and image alt text all carry accurate meaning; the unstyled page reads perfectly in order; zero validator errors.",
          proficient: "Landmarks and headings are correct and the page validates, with one or two minor semantic slips such as a generic alt text.",
          developing: "Structure relies on divs or styled text for headings, the outline skips levels, or the validator reports errors.",
        },
      },
      {
        criterion: "Accessible contact form",
        levels: {
          excellent: "Every field has a visible, connected label; input types, required, autocomplete and aria-describedby are used appropriately; the form is fully keyboard operable and its handling is explained honestly.",
          proficient: "All fields are labelled and keyboard operable, with minor gaps such as a missing autocomplete value or an unconnected hint.",
          developing: "Some fields rely on in-field hint text instead of labels, or the form cannot be submitted with the keyboard.",
        },
      },
      {
        criterion: "CSS, layout and responsiveness",
        levels: {
          excellent: "Mobile-first stylesheet with low, even specificity, a border-box reset, rem sizing, Flexbox and Grid used where each fits; no horizontal scrolling at 320px.",
          proficient: "Layout works from 320px upwards and uses Flexbox and Grid, with some unnecessary specificity or fixed sizes.",
          developing: "Layout breaks or scrolls sideways at 320px, or relies on fixed pixel widths and desktop-first overrides.",
        },
      },
      {
        criterion: "Visual accessibility",
        levels: {
          excellent: "All text passes AA contrast, focus is highly visible everywhere, nothing relies on colour alone, and reduced motion is respected.",
          proficient: "Contrast and focus visibility pass, with one minor issue such as a low-contrast hover state.",
          developing: "Some text fails contrast, the focus outline is removed or hard to see, or animations ignore reduced motion.",
        },
      },
      {
        criterion: "Testing evidence",
        levels: {
          excellent: "The test log covers every test case on the published URL, records specific findings and fixes, and notes any remaining limitations honestly.",
          proficient: "The test log covers most test cases with brief results.",
          developing: "Little or no record of testing, or tests were run only on a local copy.",
        },
      },
    ],
    estimatedMinutes: 420,
    stretch: [
      "Add a dark colour scheme with @media (prefers-color-scheme: dark), and re-check contrast for every colour pair",
      "Serve responsive images with srcset and sizes so phones download smaller files",
      "Add an error summary to the contact form that links to each invalid field",
      "Add a print stylesheet that hides the navigation and form",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which heading sequence forms a correct outline for an article page?",
        options: [
          "h1 Article title, h2 Background, h3 Early history, h2 Today",
          "h1 Site name, h1 Article title, h2 Background, h2 Today",
          "h1 Article title, h3 Background, h3 Today",
          "h2 Article title, h1 Background, h1 Today",
        ],
        answer: 0,
        feedback: [
          "Correct: one h1, sections as h2, a subsection as h3, and returning up to h2 is fine.",
          "Two h1 elements compete as the page's main title; the site name belongs in the header, not as an h1.",
          "This skips from h1 to h3, so listeners wonder whether a level is missing.",
          "The main title should be the h1, with sections below it.",
        ],
        explain: "A heading outline has one h1 and descends one level at a time; jumping back up to a higher level is allowed.",
      },
      {
        type: "fill",
        prompt: "The attribute on the html element that tells screen readers which language to pronounce the page in is ____.",
        accept: ["lang", "lang=\"en\""],
        explain: "lang declares the language of the page, which screen readers, browsers and translation tools use.",
      },
      {
        type: "debug",
        language: "html",
        prompt: "A screen reader announces the first link in this navigation as just \"link\". Click the line with the problem.",
        code: `<nav aria-label="Main">
  <a href="/"><img src="home-icon.svg"></a>
  <a href="/search">Search</a>
  <a href="/help">Help</a>
</nav>`,
        answerLine: 2,
        fix: "  <a href=\"/\"><img src=\"home-icon.svg\" alt=\"Home\"></a>",
        explain: "The link's only content is an image without alt text, so the link has no accessible name. As a functional image, its alt should name the destination, such as \"Home\".",
      },
      {
        type: "scenario",
        scenario: "A designer wants a two-column layout with a photo on the left and text on the right, and suggests building it with a table because \"tables make columns easily\".",
        prompt: "What should you recommend?",
        options: [
          "Use CSS Grid or Flexbox; keep tables for data with row and column headings",
          "Use a table, but add a caption so that screen readers know what the table is for",
          "Use a table, since a two-column split is too simple to need CSS Grid or Flexbox",
          "Put the photo and the text in one paragraph and let them wrap naturally",
        ],
        answer: 0,
        feedback: [
          "Correct: a layout table misleads screen readers and stays rigid on small screens, while CSS layout adapts.",
          "A caption doesn't change the fact that this isn't tabular data; the screen reader would still announce rows and columns.",
          "Simple layouts are exactly what Grid and Flexbox make easy, and a table would still give screen readers false structure.",
          "Inline wrapping gives no control over the two columns, and a photo with a block of text is not one paragraph of content.",
        ],
        explain: "Tables are for two-dimensional data. Use CSS Grid or Flexbox to arrange content visually.",
      },
      {
        type: "multi",
        prompt: "A form shows an error for an invalid email address. Which make the error accessible? Select all that apply.",
        options: [
          "Showing a text message that says how to fix the problem",
          "Connecting the message to the input with aria-describedby",
          "Setting aria-invalid=\"true\" on the input",
          "Turning the input's border red with no other change",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: the message must say what is wrong and how to fix it.",
          "Yes: the message is then read out when the field is focused.",
          "Yes: it tells assistive technology the current value is invalid.",
          "No: colour alone isn't perceived by everyone and gives no instructions.",
        ],
        explain: "Accessible errors are visible text, connected to the field, with the invalid state exposed; colour can only be an extra cue.",
      },
      {
        type: "single",
        prompt: "The HTML is `<nav id=\"menu\" class=\"nav\"><a class=\"link\" href=\"/\">Home</a></nav>`. The CSS contains `.nav .link { color: green; }` and, earlier in the file, `#menu a { color: red; }`. What colour is the link?",
        options: ["Red", "Green", "The browser's default link colour", "It depends on the browser"],
        answer: 0,
        feedback: [
          "Correct: #menu a scores (1, 0, 1) and .nav .link scores (0, 2, 0). The IDs column is compared first, so red wins regardless of order.",
          "Green would win only if specificity tied, because it comes later. An ID outweighs any number of classes.",
          "Both rules target the link directly, so they override the browser's default.",
          "Specificity is defined by the CSS standard, so every browser gives the same result.",
        ],
        explain: "The cascade compares specificity before source order, and one ID beats any number of classes.",
      },
      {
        type: "scenario",
        scenario: "A page heading is set in 24px regular-weight text. Its colour against the background has a contrast ratio of 3.4:1.",
        prompt: "Does it meet WCAG AA?",
        options: [
          "Yes, because 24px regular text counts as large text, which needs 3:1",
          "No: all text needs 4.5:1",
          "No: headings need 7:1",
          "Yes: headings are exempt from contrast rules because they are decorative",
        ],
        answer: 0,
        feedback: [
          "Correct: large text is at least 18pt (about 24px), or 14pt bold, and needs 3:1 at level AA.",
          "4.5:1 applies to normal-size text. Large text has a lower threshold because it is easier to read.",
          "7:1 is the stricter level AAA requirement for normal text, not the AA rule for headings.",
          "Headings are content, not decoration, and contrast requirements apply to all text, including headings.",
        ],
        explain: "WCAG AA: 4.5:1 for normal text, 3:1 for large text (at least 18pt, or 14pt bold).",
      },
      {
        type: "code",
        language: "text",
        prompt: "Complete the rule so the button's padding grows in proportion to the button's own font size.",
        code: `.button { padding: 0.5____ 1em; }`,
        accept: ["em"],
        explain: "em is relative to the element's own font size, so padding in em keeps the same proportions when the button's text gets bigger or smaller.",
      },
      {
        type: "single",
        prompt: "An element has `box-sizing: border-box; width: 250px; padding: 20px; border: 5px solid; margin: 20px;`. How wide is it from the outer edge of its left border to the outer edge of its right border?",
        options: ["250px", "300px", "340px", "200px"],
        answer: 0,
        feedback: [
          "Correct: with border-box, width includes padding and border, so the visible box is exactly 250px.",
          "That adds padding and border on top of the width, which is the content-box behaviour.",
          "That adds padding, border and margin. Margin is outside the border in both box models.",
          "200px is the content area (250 − 40 − 10), not the box's outer width.",
        ],
        explain: "border-box makes width include padding and border; margin is always extra space outside the box.",
      },
      {
        type: "order",
        prompt: "Put the layers of the CSS box model in order, from the innermost to the outermost.",
        items: ["Content", "Padding", "Border", "Margin"],
        explain: "Content sits in the middle, surrounded by padding (which shows the background), then the border, then the transparent margin that separates the box from its neighbours.",
      },
      {
        type: "scenario",
        scenario: "A settings form makes each row, a label and its field, a separate Flexbox container. The labels differ in length, so the fields start at different horizontal positions. The designer wants every field to start at the same point.",
        prompt: "What is the best change?",
        options: [
          "Make the form one two-column grid, with labels and fields as its items",
          "Add the same gap to every row, so each field gets equal space before it",
          "Add flex-wrap: wrap to every row, so long labels can push fields down",
          "Add non-breaking spaces after each shorter label until the fields line up",
        ],
        answer: 0,
        feedback: [
          "Correct: all the labels share one column track, so every field starts where the second column begins.",
          "A gap adds the same space after each label, but the labels still differ in width, so the fields stay uneven.",
          "Wrapping only moves items when a row runs out of room. It does not align fields across separate rows.",
          "Spaces are guesswork that breaks when the font, text size or language changes, and it puts layout in the content.",
        ],
        explain: "Separate flex rows cannot share column widths. A single grid gives every label and field common column tracks.",
      },
      {
        type: "multi",
        prompt: "Which belong in a responsive, accessible page's setup? Select all that apply.",
        options: [
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
          "img { max-width: 100%; height: auto; }",
          "html { font-size: 12px; }",
          "<meta name=\"viewport\" content=\"width=device-width, user-scalable=no\">",
        ],
        answers: [0,1],
        feedback: [
          "Yes: it makes mobile browsers lay out the page at the device width.",
          "Yes: images shrink to fit their container and keep their proportions.",
          "No: a fixed pixel root size overrides the user's own default font size, so rem-based text no longer follows their setting.",
          "No: user-scalable=no blocks zooming, which many low-vision users rely on.",
        ],
        explain: "Set the viewport correctly, keep images fluid, let text follow the user's font size, and never disable zoom.",
      },
      {
        type: "short",
        prompt: "A teammate argues that a div with an onclick handler is fine for a \"Delete\" control because \"it works when I click it\". In two or three sentences, explain what is wrong and what to use instead.",
        modelAnswer:
          "A div isn't focusable and doesn't respond to Enter or Space, so keyboard users can't reach or activate it, and screen readers announce it as plain text rather than a button. A <button type=\"button\"> provides focus, keyboard activation and the button role for free and can be styled to look the same. Testing with only a mouse hides the problem.",
        keyPoints: [
          "A div can't be focused or activated with the keyboard",
          "Screen readers don't announce it as a button",
          "Use a native button element, which can be styled freely",
        ],
      },
    ],
  },
};
