"use server";

import { detectDocumentType, type DetectDocumentTypeInput, type DetectDocumentTypeOutput } from "@/ai/flows/auto-detect-document-type";
import { z } from "zod";

const formSchema = z.object({
  document: z.string().min(1, "Document is required."),
});

type State = {
  message?: string;
  result?: DetectDocumentTypeOutput;
  error?: string;
};

export async function handleDocumentUpload(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = formSchema.safeParse({
    document: formData.get("document"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input. Please upload a document.",
    };
  }

  try {
    const input: DetectDocumentTypeInput = { documentDataUri: validatedFields.data.document };
    const result = await detectDocumentType(input);

    return {
      message: "Document analyzed successfully.",
      result,
    };
  } catch (e: any) {
    return {
      error: `An error occurred: ${e.message}`,
    };
  }
}
