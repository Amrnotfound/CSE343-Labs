const express = require("express");
const app = express();

// Middleware: parse JSON request bodies into req.body
app.use(express.json());

// Middleware: CORS. The React app runs on another port (5173), so the browser
// only lets it read our answers if we say that is allowed.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  // Before a POST with JSON or a DELETE, the browser first sends an OPTIONS request
  // to ask permission ("preflight"). Answer it here with the headers above.
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  next(); // go on to the matching route
});

// ---- Storage (plain JavaScript arrays, data is lost when the server restarts) ----
const posts = [
  { id: 1, name: "Hello", content: "I am making a rest api" },
  { id: 2, name: "Hi", content: "I am creating a web application" },
];
const comments = [
  { id: 1, postId: 1, comment: "This is a great start!" },
  { id: 2, postId: 1, comment: "Keep up the good work!" },
];
let nextPostId = 3;
let nextCommentId = 3;

// Helper: find a post by the :id path parameter (path params arrive as strings)
const findPost = (id) => posts.find((post) => post.id === Number(id));

// ---- Posts ----

// GET /posts -> all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id -> one post
app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

// POST /posts -> create a post. Body: { "name": "...", "content": "..." }
app.post("/posts", (req, res) => {
  const { name, content } = req.body ?? {};
  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const post = { id: nextPostId++, name, content };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  res.status(201).json(post);
});

// DELETE /posts/:id -> delete a post and its comments
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((post) => post.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  const [deleted] = posts.splice(index, 1);
  // Remove this post's comments too (loop backwards so splice doesn't skip items)
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === deleted.id) comments.splice(i, 1);
  }
  res.status(204).end();
});

// ---- Comments ----

// GET /posts/:id/comments -> comments of one post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(comments.filter((comment) => comment.postId === post.id));
});

// POST /posts/:id/comments -> add a comment. Body: { "comment": "..." }
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const { comment } = req.body ?? {};
  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }
  const newComment = { id: nextCommentId++, postId: post.id, comment };
  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
