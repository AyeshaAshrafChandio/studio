"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function UserQrCode() {
  const { toast } = useToast();
  const userId = "FlowIDQ-UserID-12345";
  const shareUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${userId}`;

  const handleShare = async () => {
    const shareData = {
      title: "My FlowIDQ Code",
      text: `Here is my FlowIDQ user code: ${userId}`,
      url: window.location.origin,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        throw new Error("Web Share API not supported");
      }
    } catch (err) {
      // Fallback to copying to clipboard
      try {
        await navigator.clipboard.writeText(userId);
        toast({
          title: "Copied to Clipboard",
          description: "Your user ID has been copied to your clipboard.",
        });
      } catch (copyError) {
        toast({
          variant: "destructive",
          title: "Sharing Failed",
          description: "Could not share or copy the code. Please try again.",
        });
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your FlowIDQ Code</CardTitle>
        <CardDescription>
          Share this QR code to securely share your documents.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="p-4 bg-white rounded-lg border">
          <Image
            src={shareUrl}
            alt="User QR Code"
            width={150}
            height={150}
            data-ai-hint="qr code"
          />
        </div>
        <Button className="w-full" onClick={handleShare}>
          <Share2 className="mr-2 h-4 w-4" />
          Share My Code
        </Button>
      </CardContent>
    </Card>
  );
}
