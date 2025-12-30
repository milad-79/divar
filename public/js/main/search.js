const searchInput = document.getElementById("search-bar");

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const value = searchInput.value.trim();
    const url = new URL(window.location.href);

    if (value) {
      url.searchParams.set("search", value);
    } else {
      url.searchParams.delete("search");
    }

    window.location.href = url;
  }
});
