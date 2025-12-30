async function loadMenu() {
  try {
    const res = await fetch("http://localhost:3400/category");
    const data = await res.json();

    document.getElementById("menu").innerHTML = renderMenu(data, 0);
  } catch (err) {
    console.error("Failed to load categories", err);
  }
}

/* Recursive render function */
function renderMenu(items, level) {
  return `
    <ul class="${level ? "mr-3 pr-3 border-r border-gray-100" : ""} space-y-1">
      ${items
        .map((item) => {
          const hasChildren = item.children?.length > 0;

          return `
          <li class="transition-all">
            <!-- Header -->
            <div
              class="accordion-header flex items-center justify-between py-2 px-3 cursor-pointer hover:bg-gray-50 transition-all"
              ${hasChildren ? "data-accordion" : ""}
            >
              <div class="flex items-center gap-2">
                <span class="ti ti-${item.icon} text-gray-500 text-base"></span>
                <a href="?slug=${
                  item.slug
                }" class="hover:text-gray-400 text-gray-600">
                  ${item.name}
                </a>
              </div>
              ${
                hasChildren
                  ? `<span class="text-gray-400 transition-transform">‹</span>`
                  : ""
              }
            </div>

            <!-- Submenu -->
            ${
              hasChildren
                ? `
              <div class="submenu hidden mt-2 space-y-1">
                ${renderMenu(item.children, level + 1)}
              </div>
            `
                : ""
            }
          </li>
        `;
        })
        .join("")}
    </ul>
  `;
}

/* Accordion toggle */
document.addEventListener("click", (e) => {
  const header = e.target.closest("[data-accordion]");
  if (!header) return;

  const li = header.parentElement;
  const submenu = header.nextElementSibling;
  const arrow = header.querySelector("span:last-child");

  submenu.classList.toggle("hidden"); // show/hide children
  li.classList.toggle("is-open"); // optional class for styling
  header.classList.toggle("mb-1"); // breathing space
  arrow?.classList.toggle("rotate-90"); // rotate arrow
});

/* Initialize menu */
loadMenu();
