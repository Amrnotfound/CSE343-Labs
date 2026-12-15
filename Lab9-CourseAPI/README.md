# CSE343 Lab 9 - Course Management API (Express + MongoDB + Routers)

A Udemy-style backend for managing courses. An Express server, Mongoose to talk to MongoDB (Atlas), and the course routes separated into their own Express Router.

## Project structure
```
Lab9-CourseAPI/
├── server.js              Express app, middleware, MongoDB connection, mounts the router
├── routes/
│   └── courseRouter.js    the CRUD endpoints (Express Router)
├── models/
│   └── Course.js          the Mongoose schema and model
├── test-api.js            npm test: calls every endpoint with sample data
├── test-cases.ipynb       18 test cases (Jupyter notebook) with their results
├── .env.example           template for the MongoDB connection string
└── screenshots/
```

## Course schema
| Field | Type | Rules |
|---|---|---|
| title | String | required |
| description | String | required |
| instructor | String | required |
| price | Number | required, min 0 |
| category | String | required (e.g. Web Development, Design, Marketing) |
| enrolledStudents | Number | default 0, min 0 |

## Endpoints (mounted at `/api/courses`)
| Method | URL | Description | Mongoose |
|---|---|---|---|
| GET | `/api/courses` | all courses (filter: `?category=Design`) | `Course.find(filter)` |
| GET | `/api/courses/:id` | one course | `Course.findById(id)` |
| POST | `/api/courses` | create a course (or an array of courses) | `Course.create(data)` |
| PUT | `/api/courses/:id` | update only the fields sent | `Course.updateOne(filter, { $set })` |
| DELETE | `/api/courses/:id` | delete a course | `Course.deleteOne(filter)` |

Status codes: `201` created, `200` OK, `400` invalid data or invalid id, `404` course or route not found.

## Middleware used
- **Built-in:** `express.json()` parses the JSON body into `req.body`
- **Application-level:** a logger that prints every request, and a 404 handler
- **Router:** `app.use("/api/courses", courseRouter)`
- **Error-handling:** `(err, req, res, next)` turns `ValidationError` and `CastError` into `400`

## Run
1. Copy `.env.example` to `.env` and put your MongoDB Atlas connection string in `MONGO_URI`
   (special characters in the password must be URL-encoded, e.g. `@` → `%40`).
2. Install and start:
```
npm install
npm start
```
Expected output:
```
Successful Connection to MongoDB
Server is running on http://localhost:5000
```

## Test
- **All endpoints at once** (second terminal): `npm test`
- **Test cases notebook:** open `test-cases.ipynb` in VS Code and click **Run All** (Python kernel)
- **From PowerShell:**
```powershell
$body = @{ title = "React for Beginners"; description = "Components, props, state and hooks."; instructor = "Omar Khaled"; price = 19.99; category = "Web Development" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/courses -ContentType "application/json" -Body $body
Invoke-RestMethod http://localhost:5000/api/courses | Format-Table title, category, price, enrolledStudents
```

## Results
All 18 test cases in `test-cases.ipynb` pass (19/19 checks, the outputs are saved in the notebook).

| Test | What it checks | Expected |
|---|---|---|
| TC1-TC3 | Create 3 courses | 201 |
| TC4-TC10 | Get all, filter by category, get one, update, check the update, delete | 200 |
| TC11 | Get a deleted course | 404 |
| TC12-TC16 | Missing fields, negative price, price not a number, invalid update value, invalid id | 400 |
| TC17 | Delete a course that is already deleted | 404 |
| TC18 | Unknown route | 404 |

## Screenshots
**GET /api/courses** - all courses
![GET all courses](screenshots/api_get_all_courses.png)

**GET /api/courses?category=Design** - filter by category
![Filter by category](screenshots/api_filter_category.png)

**GET /api/courses/:id** - one course
![Get one course](screenshots/api_get_one_course.png)

**GET /api/courses/123** - invalid id returns 400
![Invalid id](screenshots/api_error_invalid_id.png)

**MongoDB Atlas** - the `courses` collection in the `course-api` database
![Atlas collection](screenshots/atlas_courses_collection.png)
