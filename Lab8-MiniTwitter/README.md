# CSE343 Lab 8 - Mini-Twitter REST API (Node.js + Express)

An Express server that implements the mini-twitter REST API, storing data in plain JavaScript arrays. The React front end (`mini-twitter`) calls it at `http://localhost:3000`.

## Endpoints
- `GET /posts` - all posts
- `GET /posts/:id` - one post
- `POST /posts` - create a post (`{ "name": "...", "content": "..." }`)
- `DELETE /posts/:id` - delete a post and its comments
- `GET /posts/:id/comments` - comments of a post
- `POST /posts/:id/comments` - add a comment (`{ "comment": "..." }`)

## Files
- `backend/server.js` - the Express server
- `mini-twitter/src/api/api.js` - `fetch()` calls to the server
- `mini-twitter/src/App.jsx` and `src/components/` - the React UI

## Run

Backend:
```
cd backend
npm install
npm start
```

Front end (in a second terminal):
```
cd mini-twitter
npm install
npm run dev
```

Then open the link Vite prints (http://localhost:5173).
