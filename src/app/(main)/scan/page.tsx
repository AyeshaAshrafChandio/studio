"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Camera, HelpCircle, VideoOff } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function ScanPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(
    null
  );
  const [scannedData, setScannedData] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Unsupported Browser",
          description: "Your browser does not support camera access.",
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description:
            "Please enable camera permissions in your browser settings.",
        });
      }
    };

    getCameraPermission();

    // Placeholder for QR code scanning logic
    const interval = setInterval(() => {
      // In a real implementation, you'd use a library like jsQR to decode the video stream.
      // For this placeholder, we'll simulate a scan every 5 seconds if the camera is on.
      if (hasCameraPermission) {
        // setScannedData("orgId:XYZ_Hospital_123");
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [toast, hasCameraPermission]);
  
  const handleShare = () => {
    console.log("Sharing data with:", scannedData);
    // Here you would implement the Firestore transaction to share data
    toast({
        title: "Data Shared",
        description: `Your basic info has been shared.`,
    });
    setScannedData(null);
  }

  const handleCloseDialog = () => {
    setScannedData(null);
  }

  return (
    <>
      <PageHeader
        title="Scan QR Code"
        subtitle="Scan a code to connect with an organization or share documents."
      />
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 flex flex-col items-center gap-6">
            <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
              {hasCameraPermission === true ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                />
              ) : (
                <div className="flex flex-col items-center text-muted-foreground/50">
                  <VideoOff className="h-24 w-24" />
                  <p className="mt-2">Camera is off</p>
                </div>
              )}
            </div>

            {hasCameraPermission === false && (
              <Alert variant="destructive">
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser settings to use
                  this feature. You may need to refresh the page after granting
                  permission.
                </AlertDescription>
              </Alert>
            )}

            <p className="text-center text-muted-foreground">
              Position the QR code within the frame to scan it.
            </p>

            <Button variant="outline" className="w-full">
              <HelpCircle className="mr-2 h-5 w-5" />
              Scanning Help
            </Button>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!scannedData} onOpenChange={handleCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect with Organization</DialogTitle>
            <DialogDescription>
              Do you want to share your basic data (Name, CNIC, Phone) with the
              organization linked to this QR code?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 px-2 bg-muted rounded-md">
            <p className="text-sm font-mono text-muted-foreground break-all">{scannedData}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button onClick={handleShare}>Share Now</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
