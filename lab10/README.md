# CSE343 Lab 10 · Mini Twitter

Farah Khaled Ahmed · 24P0123

Run from lab10 with Node 22 and Docker Compose.

    npm ci
    npm test
    docker compose up --build

Open http://localhost:5000 and http://localhost:5000/api/health.
MongoDB uses a named volume and is reachable inside Compose at mongo:27017.
Stop with docker compose down. The volume stays intact.

To run the image separately, start MongoDB first and connect the application to the Compose network.

    docker compose up -d mongo
    docker build -t mini-twitter .
    docker run -p 5000:5000 --network lab10_default -e MONGO_URI=mongodb://mongo:27017/cse343_lab10 mini-twitter

For Railway, set the service root to /lab10 and reference the MongoDB service URL as MONGO_URI. Railway supplies PORT. Set the health check to /api/health and enable Wait for CI on main. The repository workflow tests the app and builds the image.

This is a classroom demo with shared posts. Do not enter private information.
