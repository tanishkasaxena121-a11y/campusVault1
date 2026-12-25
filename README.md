
# CampusVault – Campus Resource Sharing Platform

## 1. Project Overview

CampusVault is a web-based platform designed to help students share and access academic resources in one place.

Students can add useful study resource links, browse available resources, and search for materials according to their subject or category.

The main goal is to make academic resource sharing simple, organized, and accessible.

## 2. Features

- Add academic resources using URLs.
- Browse available study resources.
- Search resources by title or subject.
- Filter resources by category.
- Open resources through external links.
- Store resource information using browser LocalStorage.
- Retain saved resources after refreshing the page.
- Responsive user interface.

## 3. Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – Functionality and interactivity.
- LocalStorage – Browser-based data storage.

## 4. Project Structure

CampusVault/
│
├── index.html
├── style.css
├── script.js
└── README.md

## 5. How to Run the Project

1. Download or clone the project repository.
2. Open the CampusVault folder in VS Code.
3. Open index.html in a web browser.
4. Add a resource using its title, subject, category, and URL.
5. Search and filter resources to explore the platform.

No additional installation is required.

## 6. AWS Architecture – Proposed Design

The proposed cloud architecture uses the following AWS services:

- AWS Amplify: Hosting the frontend application.
- Amazon API Gateway: Handling API requests.
- AWS Lambda: Processing application requests.
- Amazon DynamoDB: Storing resource information and metadata.
- Amazon S3: Storing academic files and documents.


### AWS Architecture Diagram

```mermaid
flowchart TD
    A[Students / Browser]
    B[AWS Amplify - Frontend Hosting]
    C[Amazon API Gateway]
    D[AWS Lambda]
    E[Amazon DynamoDB - Resource Details]
    F[Amazon S3 - Academic Files]

    A --> B
    A --> C
    C --> D
    D --> E
    D --> F
```

**Note:** This is a proposed AWS architecture. The current prototype uses LocalStorage and does not have an active AWS integration.


### Proposed Workflow

1. Students access the website through a browser.
2. The frontend is hosted using AWS Amplify.
3. API requests are sent to Amazon API Gateway.
4. AWS Lambda processes the requests.
5. DynamoDB stores resource details.
6. Amazon S3 stores uploaded academic documents.
7. Students can retrieve and access available resources.

**Note:** The current prototype uses browser LocalStorage and external resource links. AWS services are part of the proposed future architecture and are not connected in the current implementation.

## 7. Future Scope

- AWS cloud integration.
- Actual PDF and document uploads.
- Student authentication and login.
- Shared resource database.
- Resource ratings and downloads.
- Admin dashboard for managing resources.

## 8. Conclusion

CampusVault provides a simple and organized platform for academic resource sharing. The current prototype demonstrates its core functionality, while the proposed AWS architecture provides a path toward a scalable cloud-based application.
