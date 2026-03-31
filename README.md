Sentinel SIEM (Frontend Log Analysis & Incident Visualization)
Overview

Sentinel SIEM is a browser-based log analysis and incident management system inspired by SIEM (Security Information and Event Management) architecture. It enables ingestion, parsing, rule-based detection, categorization, and visualization of log data entirely on the client side.

This project demonstrates core security analytics concepts using a lightweight, event-driven frontend architecture.

Key Capabilities
Log Ingestion
Supports .log, .txt, .csv file formats
Drag-and-drop and file picker interfaces
Client-side file processing using the FileReader API
Detection Engine
Rule-based classification using keyword matching
Severity levels:
High: error, fail, critical
Medium: warn, alert
Categorization

Log entries are grouped into:

Authentication
Network
System
Malware
Dashboard Analytics
Total event count
Severity distribution
Alert count
Time-series event trend (5-minute intervals)
Incident Management
Tabular incident view
Real-time search and filtering
Incident status lifecycle:
Investigating
Resolved
CSV export for reporting
Visualization
Event trend chart
Category distribution
Recent log entries
Alert summaries
System Architecture
flowchart TD
    A[User Uploads Log File] --> B[FileReader API]
    B --> C[Log Parsing]
    C --> D[Detection Engine]
    D --> E[Categorization Engine]
    E --> F[localStorage Data Layer]

    F --> G[Dashboard View]
    F --> H[Incidents View]

    G --> I[Metrics and Visualization]
    H --> J[Search Filter Export]
What is this?
Application Workflow
sequenceDiagram
    participant User
    participant Upload
    participant Storage
    participant Dashboard
    participant Incidents

    User->>Upload: Upload log file
    Upload->>Upload: Parse and analyze logs
    Upload->>Storage: Store processed data

    User->>Dashboard: Open dashboard
    Dashboard->>Storage: Fetch metrics
    Dashboard->>User: Render analytics

    User->>Incidents: View incidents
    Incidents->>Storage: Fetch incidents
    Incidents->>User: Display and filter
What is this?
Component Structure
index.html
Login interface (static)
Entry point into the system
upload.html
Core ingestion and processing module
Performs:
File parsing
Detection
Categorization
Persists results in localStorage
dash.html
Visualization layer
Displays:
Metrics
Event trends
Category breakdown
Alerts
incidents.html
Incident management interface
Provides:
Search
Filtering
Status updates
Export functionality
style.css
Centralized design system
CSS variables for theming
Grid-based layout and reusable components
Detection Logic
flowchart TD
    A[Log Line] --> B{Keyword Match}

    B -->|error fail critical| C[High Severity]
    B -->|warn alert| D[Medium Severity]
    B -->|none| E[Ignored]

    C --> F[Incident Generated]
    D --> F
What is this?
Event Trend Computation
flowchart TD
    A[Log Data] --> B[Extract Timestamp]
    B --> C[Group into 5-minute buckets]
    C --> D[Count events]
    D --> E[Normalize values]
    E --> F[Render chart]
What is this?
Data Storage Model

All processed data is stored in browser localStorage:

{
  "totalEvents": 1200,
  "highSeverity": 45,
  "alerts": 80,
  "incidents": [],
  "logLines": [],
  "allLogLines": [],
  "categories": {
    "Authentication": 200,
    "Network": 300,
    "System": 150,
    "Malware": 50
  }
}
Limitations

This implementation is a client-side simulation and does not represent a production-grade SIEM system.

Key limitations include:

No backend or centralized logging
No authentication or access control
No real-time ingestion
No correlation engine
Keyword-based detection (low accuracy)
Limited storage capacity (browser constraints)
Future Enhancements
Detection Improvements
Regex-based parsing
Structured log extraction (timestamp, IP, user, event)
Correlation rules (multi-event detection)
Backend Integration
Node.js or Python backend
REST API for ingestion
Database integration (MongoDB / PostgreSQL)
Security
Authentication (JWT-based)
Role-based access control
Real-Time Processing
Streaming via WebSockets or message queues
Continuous monitoring
Upgrade Path
flowchart LR
    A[Current Frontend System] --> B[Backend API Integration]
    B --> C[Structured Log Processing]
    C --> D[Correlation Engine]
    D --> E[Scalable SIEM Architecture]
What is this?
Technology Stack
HTML5
CSS3 (custom design system)
JavaScript (vanilla)

Browser APIs:

FileReader API
localStorage
DOM Event System
Core Concepts Demonstrated
Event-driven programming
Client-side data processing pipelines
State persistence across views
Rule-based detection systems
Incident lifecycle management
Dashboard and visualization design
Usage
Open index.html
Navigate to Upload page
Upload a supported log file
View results in Dashboard and Incidents pages
Summary

This project implements a simplified SIEM-inspired pipeline using only frontend technologies. It demonstrates understanding of log processing, event classification, incident tracking, and visualization workflows.

It serves as a foundation for extending into a full-scale SIEM system with backend infrastructure, real-time ingestion, and advanced detection capabilities.
