"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, File, X, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "text/plain": [".txt"],
    },
  });

  const removeFile = (name: string) => {
    setFiles((files) => files.filter((f) => f.name !== name));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setIsUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    // For MVP, just uploading the first file
    formData.append("file", files[0]);

    // Simulated progress bar for better UX while processing
    const interval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 5, 95));
    }, 500);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      clearInterval(interval);
      
      if (!response.ok) {
        throw new Error("Upload failed");
      }

      setUploadProgress(100);
      setFiles([]);
      alert("File uploaded and processed successfully!");
    } catch (error) {
      clearInterval(interval);
      console.error(error);
      alert("Failed to process file.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Upload Study Materials</h2>
        <p className="text-muted-foreground">
          Upload PDFs, images, or text files. Our AI will extract the text, create summaries, and prepare flashcards.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-indigo-500 bg-indigo-500/10" : "border-border hover:border-indigo-400 hover:bg-secondary/50"
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-1">Drag & drop files here</h3>
            <p className="text-sm text-muted-foreground mb-4">Or click to select files</p>
            <p className="text-xs text-muted-foreground">Supported formats: PDF, PNG, JPG, TXT</p>
          </div>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selected Files</CardTitle>
            <CardDescription>Review the files you have selected before uploading.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {files.map((file) => (
                <li key={file.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border">
                  <div className="flex items-center gap-3">
                    <File className="w-5 h-5 text-indigo-400" />
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button onClick={() => removeFile(file.name)} className="text-muted-foreground hover:text-destructive">
                    <X className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={handleUpload}
                disabled={isUploading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
              >
                {isUploading ? (
                  <>
                    <UploadCloud className="w-4 h-4 animate-bounce" />
                    Uploading... {uploadProgress}%
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Upload & Process with AI
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
