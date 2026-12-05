# Moon Valley residences

This folder now contains a static apartment experience. It does not need a Gemini API key or a React runtime.

- `index.html` is the tower selector. Hover an apartment to preview it and click to open its detail page.
- `apartment.html` is the selected apartment page. Room markers open `room.html` with the selected unit and room in its URL.
- `room.html` shows a focused view of the selected room and links to other rooms in the residence.
- `styles.css`, `script.js`, `apartment.css`, `apartment.js`, `room.css`, and `room.js` provide the page styling and interactions.

The room views currently zoom into the matching part of `apartment.png`. Add dedicated interior renders to this folder to replace those focused cutaway views.

To preview locally, serve this folder over HTTP, for example with `python -m http.server 8000`, then open `http://localhost:8000/`. The pages use regular deferred scripts and work as static files.
