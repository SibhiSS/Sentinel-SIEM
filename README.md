# Sentinel SIEM

Sentinel SIEM is a web-based log analysis and incident visualization platform. It provides rule-based detection, categorization, and tracking of log events, combining client-side file processing with a scalable backend for data persistence. 

This project demonstrates core security analytics concepts using an event-driven frontend architecture and a RESTful Node.js backend.

## Features

- **Log Processing Pipeline**: Ingest and analyze `.log`, `.txt`, and `.csv` files directly in the browser using the FileReader API.
- **Rule-Based Detection**: Classifies log lines based on keyword matching. High severity events (error, fail, critical) and medium severity events (warn, alert) are automatically flagged.
- **Categorization Engine**: Groups log events into specific domains, including Authentication, Network, System, and Malware.
- **Analytics Dashboard**: Provides time-series event trends, severity distributions, and summary metrics.
- **Incident Management**: Tabular interface for tracking investigation status, filtering events, and exporting reports to CSV format.
- **Authentication**: Supports standard credential-based login and Google OAuth integration.
- **Data Persistence**: Stores processed metrics, log lines, and incident records in MongoDB via a Node.js API.

## System Architecture

The application is structured into a lightweight frontend client and an Express-based API server. 

- **Frontend**: HTML5, CSS3, and vanilla JavaScript.
- **Backend**: Node.js and Express.
- **Database**: MongoDB (Mongoose).
- **Authentication**: Google Auth Library.

```mermaid
flowchart TD
    A["User Uploads Log File"] --> B["FileReader API"]
    B --> C["Log Parsing"]
    C --> D["Detection Engine"]
    D --> E["Categorization Engine"]
    E --> F["Client-Side Data Object"]
    F --> K["Express REST API"]
    K --> L[("MongoDB")]
    F --> G["Dashboard View"]
    F --> H["Incidents View"]
```

### Processing Workflow

1. User authenticates via standard credentials or Google OAuth.
2. Log file is uploaded and parsed entirely on the client side.
3. Detection and categorization rules are applied locally to minimize server overhead.
4. Processed metrics and incident data are transmitted to the REST API and stored in MongoDB.
5. The dashboard and incident views fetch historical data from the API for visualization.

## Setup and Installation

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance (local or MongoDB Atlas)
- Google Cloud Console project with OAuth credentials

### Installation Steps

1. Clone the repository and install dependencies:
```bash
git clone https://github.com/SibhiSS/Sentinel-SIEM.git
cd Sentinel-SIEM
npm install
```

2. Configure environment variables by creating a `.env` file in the root directory:
```env
MONGO_URI=mongodb://127.0.0.1:27017/sentinel_siem
PORT=3000
GOOGLE_CLIENT_ID=your_google_client_id_here
```

3. Start the application:
```bash
node api/index.js
```
The server will start on port 3000 (or the port specified in the environment file). The static frontend files are served directly from the root path.

## Deployment

This project is configured for serverless deployment on Vercel. The included `vercel.json` configuration maps `/api/*` routes to the Express serverless functions, while serving the static HTML, JavaScript, and CSS assets natively.

## Limitations

- The current detection logic relies on keyword matching rather than complex regular expression parsing or stateful correlation.
- Log processing is bounded by the client's browser memory constraints, making it suitable for moderate file sizes rather than large-scale streaming telemetry.
- This system is designed as an educational demonstration of SIEM workflows and is not intended for production security environments.

## License

This project is licensed under the ISC License.

### Application Modules


#### 1. Ingestion Engine
Utilizes the browser's FileReader API for asynchronous file reading, allowing large text blocks to be parsed without blocking the main browser thread.


#### 2. Local Parsing & Normalization
Raw text is split line-by-line, timestamp formats are standardized, and unparseable rows are filtered out before applying detection rules.


#### 3. Alert Generation & Deduplication
Matches log signatures against predefined risk keywords. Generates high or medium alerts and prevents duplicate incidents for rapid identical occurrences.


### REST API Endpoints


#### POST /api/logs`nReceives a JSON payload containing the parsed log metrics, category breakdown, and raw incident arrays to be persisted in MongoDB.


#### GET /api/logs & GET /api/logs/:id`nRetrieves historical log aggregates and specific detailed metrics for a given log upload, driving the historical dashboard visualizations.


#### POST /api/login`nStandard credential authentication for the default administrator account, validating user access against the database.


#### POST /api/google-login`nVerifies a Google OAuth ID token using the google-auth-library and provisions or authenticates the user transparently.


### Database Schema (MongoDB)


#### User Schema
Stores system administrators and OAuth-provisioned users, tracking their unique username identifiers and credential hashes.


#### Log Schema
Records metadata such as ileName and uploadTime, along with aggregated counts for 	otalEvents, highSeverity, and structured categories.

