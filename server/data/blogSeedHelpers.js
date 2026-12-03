// HTML helpers for the starter blog posts (data/blogSeedPosts*.js). Output
// matches what the admin editor produces and what utils/blogHtml.js allows.

const SITE = (process.env.BLOG_SEED_SITE_URL || "https://lushware.net").replace(/\/$/, "");
const img = (path) => `${SITE}${path}`;

const ul = (...items) => `<ul>${items.map((i) => `<li><p>${i}</p></li>`).join("")}</ul>`;
const ol = (...items) => `<ol>${items.map((i) => `<li><p>${i}</p></li>`).join("")}</ol>`;
const tasks = (...items) =>
  `<ul data-type="taskList">${items
    .map((i) => `<li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>${i}</p></div></li>`)
    .join("")}</ul>`;
const table = (head, rows) =>
  `<table><tbody><tr>${head.map((h) => `<th><p>${h}</p></th>`).join("")}</tr>${rows
    .map((r) => `<tr>${r.map((c) => `<td><p>${c}</p></td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
const callout = (variant, html) => `<div class="callout callout-${variant}"><p>${html}</p></div>`;
const figure = ({ src, alt, caption, align = "center", width = 100 }) =>
  `<figure class="blog-figure align-${align}" style="width:${width}%" data-align="${align}" data-width="${width}"><img src="${src}" alt="${alt}">${
    caption ? `<figcaption>${caption}</figcaption>` : ""
  }</figure>`;
const ext = (href, text) => `<a href="${href}" target="_blank">${text}</a>`;

module.exports = { SITE, img, ul, ol, tasks, table, callout, figure, ext };
