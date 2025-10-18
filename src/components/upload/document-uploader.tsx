"use client";

import { useFormStatus } from "react-dom";
import { handleDocumentUpload } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { UploadCloud, FileCheck2, Loader2, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect, useActionState } from "react";
import Image from "next/image";
import { Progress } from "../ui/progress";

const initialState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Analyze Document"
      )}
    </Button>
  );
}

export function DocumentUploader() {
  const [state, formAction] = useActionState(handleDocumentUpload, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        if (hiddenInputRef.current) {
          hiddenInputRef.current.value = reader.result as string;
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleReset = () => {
    setPreview(null);
    setFileName("");
    if (formRef.current) {
      formRef.current.reset();
    }
    if (hiddenInputRef.current) {
        hiddenInputRef.current.value = "";
    }
    // A trick to reset the form state by re-triggering the form action with empty data
    formAction(new FormData());
  };

  return (
    <Card>
      <form ref={formRef} action={formAction}>
        <CardHeader>
          <CardTitle>AI Document Scanner</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!preview ? (
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="dropzone-file"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, or PDF (MAX. 5MB)
                  </p>
                </div>
                <Input
                  id="dropzone-file"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  accept="image/png, image/jpeg, application/pdf"
                />
              </label>
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <div className="relative w-full h-48">
                <Image
                  src={preview}
                  alt="Document preview"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
          )}
          <input type="hidden" name="document" ref={hiddenInputRef} />
          {fileName && (
            <div className="text-sm text-center text-muted-foreground">
              File: {fileName}
            </div>
          )}

          {state?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {state?.result && (
            <Alert variant="default" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
              <FileCheck2 className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800 dark:text-green-300">Analysis Complete</AlertTitle>
              <AlertDescription>
                <div className="grid gap-2 mt-2">
                    <div className="flex justify-between">
                        <span className="font-medium">Detected Type:</span>
                        <span className="font-semibold text-green-700 dark:text-green-400">{state.result.documentType}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Confidence:</span>
                            <span className="font-semibold">{Math.round(state.result.confidence * 100)}%</span>
                        </div>
                         <Progress value={state.result.confidence * 100} />
                    </div>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {(preview || state.result || state.error) && (
            <Button variant="outline" onClick={handleReset} type="button">
              Reset
            </Button>
          )}
          {preview && !state.result && <SubmitButton />}
        </CardFooter>
      </form>
    </Card>
  );
}
