# Azure AI Photo Inspector

An AI-powered image analysis application built with **Microsoft Azure**, **Azure AI Vision**, **Azure Functions**, and **Azure Static Web Apps**.

Upload an image and let Azure AI Vision analyze its content, generate a descriptive caption, and identify relevant tags.

![Project Status](https://img.shields.io/badge/Status-In%20Development-orange)
![Azure](https://img.shields.io/badge/Cloud-Microsoft%20Azure-0078D4)
![JavaScript](https://img.shields.io/badge/Frontend-JavaScript-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Overview

Azure AI Photo Inspector demonstrates how to build and deploy a serverless image analysis application using Azure cloud services.

Users can upload an image through a web interface. The frontend sends the image to an Azure Functions API, which communicates with Azure AI Vision and returns the analysis results.

### Key Features

- **Image Upload:** Upload images using file selection or drag and drop.
- **Image Preview:** Preview the selected image before analysis.
- **AI Image Captioning:** Generate descriptions of image content.
- **Image Tagging:** Identify relevant objects and concepts.
- **Serverless Backend:** Process image requests using Azure Functions.
- **Cloud Hosting:** Host the frontend using Azure Static Web Apps.
- **Responsive Interface:** Access the application on desktop and mobile devices.

---

## Architecture


### Azure Services

| Service | Responsibility |
|---|---|
| Azure Static Web Apps | Frontend hosting |
| Azure Functions | Serverless backend API |
| Azure AI Vision | Image analysis and recognition |
| Azure Resource Group | Resource management |
| Azure Monitor / Application Insights | Monitoring and diagnostics |

---

## Technology Stack

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Azure Functions
- HTTP API

**Artificial Intelligence**
- Azure AI Vision

**Cloud & DevOps**
- Microsoft Azure
- Git
- GitHub
- Azure Static Web Apps deployment

---

## Project Structure

```text
azure-ai-photo-inspector/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── api/
│   ├── host.json
│   ├── package.json
│   └── analyzeImage/
│       ├── function.json
│       └── index.js
│
├── architecture/
│   └── architecture.png
│
├── docs/
│   ├── deployment.md
│   └── configuration.md
│
├── .gitignore
└── README.md
```

---

## How It Works

1. The user selects an image or drags it into the upload area.
2. JavaScript reads the image and converts it to Base64.
3. The frontend sends the image to the Azure Functions HTTP API.
4. Azure Functions sends the image to Azure AI Vision.
5. Azure AI Vision analyzes the image.
6. The backend returns a JSON response containing the caption and tags.
7. The frontend displays the analysis results.

### Example API Request

```json
{
  "image": "BASE64_IMAGE_DATA"
}
```

### Example API Response

```json
{
  "caption": "A dog playing in a green park.",
  "tags": [
    "dog",
    "park",
    "grass",
    "outdoor"
  ]
}
```

---

## Local Development

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Microsoft Azure account
- Azure Functions Core Tools
- Git

### 1. Clone the repository

```bash
git clone https://github.com/abwaris7/azure-ai-photo-inspector.git

cd azure-ai-photo-inspector
```

### 2. Configure the frontend

Open:

```text
frontend/app.js
```

Configure your Azure Functions endpoint:

```javascript
const API_URL = "YOUR_AZURE_FUNCTION_URL";
```

### 3. Configure backend environment variables

Configure the following application settings in your Azure Function App:

```text
VISION_ENDPOINT
VISION_KEY
```

Never store API keys or other secrets in frontend JavaScript or commit them to GitHub.

### 4. Install backend dependencies

```bash
cd api
npm install
```

### 5. Run Azure Functions locally

```bash
func start
```

### 6. Run the frontend

Open the frontend using a local development server, such as the VS Code Live Server extension.

---

## Azure Deployment

The intended deployment architecture uses:

1. **Azure AI Vision:** Create and configure the AI resource.
2. **Azure Functions:** Deploy the backend API and configure its application settings.
3. **Azure Static Web Apps:** Deploy the frontend.
4. **CORS:** Allow requests from the Static Web App origin.
5. **Testing:** Verify the complete image-upload and analysis workflow.

See the `docs/` directory for deployment and configuration instructions.

---

## Security Considerations

- Store Azure AI Vision credentials in Azure Function App settings.
- Never expose API keys in frontend JavaScript.
- Never commit `.env` files or credentials to GitHub.
- Configure CORS to allow only the required frontend origins.
- Validate uploaded image types and sizes in the backend.
- Handle API errors without exposing sensitive information.

---

## Future Improvements

- Add user authentication with Microsoft Entra ID.
- Support image analysis history.
- Store uploaded images using Azure Blob Storage.
- Add monitoring with Application Insights.
- Implement automated CI/CD using GitHub Actions.
- Add more advanced image analysis capabilities.

---

## Learning Objectives

This project demonstrates practical experience with:

- Serverless application architecture.
- Azure Functions and HTTP APIs.
- Azure AI service integration.
- Frontend-to-backend communication.
- Cloud resource configuration.
- API security and environment variables.
- Cloud deployment and troubleshooting.
- Git and GitHub project management.

---

## License

This project is licensed under the MIT License.

---

**Author:** Abdul Waris Khan

**Project:** Azure AI Photo Inspector

**Cloud Platform:** Microsoft Azure
