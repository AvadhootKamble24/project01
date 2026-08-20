# Project 01

Project 01 is the starting point for a MERN stack application. The repository currently contains an Express-based API foundation with a health-check endpoint. The client application and additional business features are planned for subsequent development.

## Current Status

- **API:** Express 5 server
- **Client:** Scaffold directory created; implementation pending
- **Database:** Not configured yet
- **Authentication:** Not configured yet
- **Testing:** Test suite not configured yet

## Repository Structure

```text
project01/
├── client/                 # Frontend application (planned)
├── server/
│   ├── app/
│   │   ├── config/         # Application configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Data models
│   │   ├── routes/         # API route definitions
│   │   └── app.js          # Express application configuration
│   ├── package.json
│   └── server.js           # HTTP server entry point
└── README.md
```

## Prerequisites

- Node.js 20 or later
- npm 10 or later

Check your installed versions:

```bash
node --version
npm --version
```

## Getting Started

1. Clone the repository and move into the project directory.

	```bash
	git clone <repository-url>
	cd project01
	```

2. Install the server dependencies.

	```bash
	cd server
	npm install
	```

3. Start the API.

	```bash
	node server.js
	```

	The API listens on `http://localhost:8080`.

4. Verify the service is running.

	```bash
	curl http://localhost:8080/api/health
	```

	Expected response:

	```json
	{
	  "message": "API is healthy and running"
	}
	```

## API Reference

### Health Check

Returns the current availability status of the API.

```http
GET /api/health
```

**Response:** `200 OK`

```json
{
  "message": "API is healthy and running"
}
```

## Development Notes

- The API is configured to parse JSON request bodies.
- Routes are mounted under the `/api` prefix.
- The server port is currently set to `8080` in the application entry point.
- Environment-based configuration, structured logging, validation, error handling, and automated tests should be added before production deployment.

## Production Readiness

Before deploying this service to production, complete the following:

- Move the port and other runtime settings to environment variables.
- Add a production process manager and graceful shutdown handling.
- Add centralized error handling and request validation.
- Configure security headers, CORS, rate limiting, and structured logging.
- Add unit and integration tests to the CI pipeline.
- Add database configuration, migrations, and backup procedures when persistence is introduced.
- Add health, readiness, and observability checks appropriate to the deployment platform.

## Contributing

1. Create a feature branch from the default branch.
2. Keep changes focused and add tests for new behavior.
3. Verify the API health check and run the available checks locally.
4. Open a pull request with a clear summary and testing notes.

## License

No project license has been selected yet.
