
const API_URL = "https://aphoto-inspector-api-hfdtgxeadsgaggau.ukwest-01.azurewebsites.net/api/AnalyzeImage";

let base64Image = "";

const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const preview = document.getElementById("preview");
const previewWrap = document.getElementById("previewWrap");

const loader = document.getElementById("loader");
const result = document.getElementById("result");
const resultsEmpty = document.getElementById("resultsEmpty");

const caption = document.getElementById("caption");
const tagsContainer = document.getElementById("tags");

const analyzeButton = document.getElementById("analyzeButton");
const inputStatus = document.getElementById("inputStatus");
const outDot = document.getElementById("outDot");
const outText = document.getElementById("outText");

// Status functions
function setInputStatus(className, message) {
    inputStatus.querySelector(".sdot").className = `sdot ${className}`;
    inputStatus.querySelector(".stext").textContent = message;
}

function setOutputStatus(className, message) {
    outDot.className = `sdot ${className}`;
    outText.textContent = message;
}

// Open file browser when upload area is clicked
dropZone.addEventListener("click", function () {
    fileInput.click();
});

// Allow keyboard access
dropZone.setAttribute("tabindex", "0");
dropZone.setAttribute("role", "button");

dropZone.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        fileInput.click();
    }
});

// Process selected image
function handleImage(file) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        base64Image = reader.result.split(",")[1];

        preview.src = reader.result;
        preview.classList.remove("hidden");
        previewWrap.classList.remove("hidden");

        document.getElementById("uzTitle").textContent = file.name;

        dropZone.classList.add("has-file");

        result.classList.add("hidden");
        loader.classList.add("hidden");
        resultsEmpty.classList.remove("hidden");

        setInputStatus("sdot-ready", "Image loaded");
        setOutputStatus("sdot-idle", "Ready to analyze");
    };

    reader.onerror = function () {
        alert("Unable to read this image.");
    };

    reader.readAsDataURL(file);
}

// Browse file selection
fileInput.addEventListener("change", function (event) {
    handleImage(event.target.files[0]);
});

// Drag over upload area
dropZone.addEventListener("dragover", function (event) {
    event.preventDefault();
    event.stopPropagation();

    dropZone.classList.add("drag-over");
});

// Leave upload area
dropZone.addEventListener("dragleave", function (event) {
    event.preventDefault();

    dropZone.classList.remove("drag-over");
});

// Drop image
dropZone.addEventListener("drop", function (event) {
    event.preventDefault();
    event.stopPropagation();

    dropZone.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];

    if (file) {
        handleImage(file);
    }
});

// Analyze image
async function analyzeImage() {
    if (!base64Image) {
        alert("Please upload an image first.");
        return;
    }

    if (!API_URL || API_URL === "YOUR_AZURE_FUNCTION_URL") {
        alert("Please configure your Azure Function URL in app.js.");
        return;
    }

    analyzeButton.disabled = true;

    loader.classList.remove("hidden");
    result.classList.add("hidden");
    resultsEmpty.classList.add("hidden");

    previewWrap.classList.add("is-scanning");

    setInputStatus("sdot-busy", "Processing");
    setOutputStatus("sdot-busy", "Analyzing image...");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image: base64Image
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!data.caption && !Array.isArray(data.tags)) {
            throw new Error("Invalid response from Azure AI Vision.");
        }

        caption.textContent = data.caption || "No caption available.";

        tagsContainer.innerHTML = "";

        if (Array.isArray(data.tags)) {
            data.tags.forEach(tag => {
                const span = document.createElement("span");

                span.className = "tag";
                span.textContent = typeof tag === "string"
                    ? tag
                    : tag.name || tag.tag || "";

                if (span.textContent) {
                    tagsContainer.appendChild(span);
                }
            });
        }

        loader.classList.add("hidden");
        result.classList.remove("hidden");

        setInputStatus("sdot-done", "Analyzed");
        setOutputStatus("sdot-done", "Complete");

    } catch (error) {
        console.error("Image analysis failed:", error);

        loader.classList.add("hidden");
        resultsEmpty.classList.remove("hidden");

        setInputStatus("sdot-ready", "Image loaded");
        setOutputStatus("sdot-idle", "Analysis failed");

        alert("Unable to analyze the image. Please check your API connection.");

    } finally {
        analyzeButton.disabled = false;
        previewWrap.classList.remove("is-scanning");
    }
}
