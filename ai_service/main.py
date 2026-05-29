from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="MindVault AI Service",
    description="Python microservice for OCR and AI operations",
    version="1.0.0",
)

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthResponse(BaseModel):
    status: str
    service: str

@app.get("/", response_model=HealthResponse)
async def root():
    return {"status": "ok", "service": "MindVault AI Microservice"}

class OCRRequest(BaseModel):
    document_id: str
    file_url: str
    file_type: str

@app.post("/process", response_model=HealthResponse)
async def process_document(req: OCRRequest):
    """
    Simulates downloading the file from file_url and running OCR.
    In a real app, you would:
    1. Download the file from Cloudinary (req.file_url)
    2. If it's a PDF, convert pages to images.
    3. Run pytesseract.image_to_string() or Google Vision API.
    4. Send the extracted text back to the Next.js API or save to DB directly.
    """
    print(f"Processing document {req.document_id} from {req.file_url}")
    
    # Mocking OCR Delay
    import asyncio
    await asyncio.sleep(2)
    
    # Mocking Extracted Text
    extracted_text = f"This is the simulated extracted text for document {req.document_id}."
    
    # TODO: Send extracted_text back to Next.js webhook to update the Document model
    
    return {"status": "processing_complete", "service": "MindVault AI Microservice"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
