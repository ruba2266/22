function searchBooks() {
    const name = document.getElementById("searchInput").value.trim();
    const resultsDiv = document.getElementById("results");

    if (name === "") {
        resultsDiv.innerHTML = "<p>Please type something to search.</p>";
        return;
    }

    const url = `https://openlibrary.org/search.json?q=${name}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            resultsDiv.innerHTML = ""; // Clear old results

            if (!data.docs || data.docs.length === 0) {
                resultsDiv.innerHTML = "<p>No results found.</p>";
                return;
            }

            data.docs.forEach(book => {
                const title = book.title || "Unknown Title";
                const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";

                const card = `
                    <div class="card">
                        <h3>${title}</h3>
                        <p><strong>Author:</strong> ${author}</p>
                    </div>
                `;
                resultsDiv.innerHTML += card;
            });
        })
        .catch(error => {
            resultsDiv.innerHTML = "<p>Error fetching data.</p>";
            console.error(error);
        });
}
