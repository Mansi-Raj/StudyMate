# StudyMate

## Summary
StudyMate is a full-stack AI study assistant that answers student questions using the Gemini 2.5 Flash API. It's built as a monorepo with a React frontend and a Java Spring Boot backend, fully containerized for consistent local development and deployment.

## Goal
To give students a fast, reliable way to ask questions and get contextual answers, with private, persistent conversation history — similar in spirit to ChatGPT/Claude's chat interface, built from scratch to understand how that kind of system actually works end to end.

## Tech Stack
* **Frontend**: React, JavaScript, Tailwind CSS, Axios
* **Backend**: Java, Spring Boot, Spring Security (JWT), Spring Data JPA, Maven
* **AI**: Google Gemini 2.5 Flash API
* **Database**: MySQL (chat history, conversations, and user data)
* **DevOps & Tools**: Docker, Docker Compose, GitHub Actions (CI/CD), Git

## Features
* **AI Q&A**: Ask questions and get contextual answers from Gemini 2.5 Flash, typically returning in 4–6 seconds.
* **Multi-Conversation Support**: Start new chats and switch between past conversation threads, similar to ChatGPT/Claude — backed by a `Conversation` entity linked to chat messages.
* **JWT Authentication**: Secured REST endpoints with Spring Security; each user's conversations and history stay private. Axios interceptors on the frontend attach auth tokens automatically.
* **Persistent History**: Chat history stored via Spring Data JPA + MySQL, tested with 200+ logged messages.
* **Containerized Environment**: Independent Dockerfiles for frontend and backend, orchestrated via a root `docker-compose` config. Full stack starts up in 20–40 seconds.

## Project Structure
* **frontend**: React app — components, API layer (Axios), auth context, chat/sidebar UI.
* **studymate-backend**: Maven-managed Spring Boot app following standard MVC architecture (controllers, services, repositories, entities).

## Getting Started

### Prerequisites
* Docker and Docker Compose
* Node.js and npm (for local frontend development)
* Java Development Kit (JDK) (for local backend development)
* MySQL Server (if running the database locally, outside Docker)
* Git

### Running the Application (Docker)
From the project root:
```bash
docker-compose up --build
```

### Local Development
**Frontend**
```bash
cd frontend
npm install
npm run dev
```

**Backend**
```bash
cd studymate-backend
./mvnw spring-boot:run
```

## Future Scope
* **Real-time WebSockets**: Move from REST polling to WebSockets (STOMP) for lower-latency responses.
* **Broader Study Toolkit**: Expand beyond Q&A into notes, schedule/task management, reading materials, quizzes, and group study — moving from a single-purpose assistant toward a fuller study platform.
* **Streaming Responses**: Add token-by-token streaming for AI answers instead of waiting for the full response.
* **Auto-titled Conversations**: Generate conversation titles automatically from the first message, like modern chat apps.
