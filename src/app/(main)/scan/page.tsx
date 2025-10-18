"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Camera, HelpCircle, VideoOff, Loader2, ScanLine } from "lucide-react";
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
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();
  const [cameraOn, setCameraOn] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setCameraOn(false);
    }
  };

  const startCamera = async () => {
    if (streamRef.current) return;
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
      setHasCameraPermission(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setHasCameraPermission(true);
      setCameraOn(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsScanning(true);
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

  useEffect(() => {
    // Cleanup on component unmount
    return () => {
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let scanTimeout: NodeJS.Timeout;
    if (isScanning && hasCameraPermission) {
      // Simulate scanning for a QR code
      scanTimeout = setTimeout(() => {
        setIsScanning(false);
        setScannedData("orgId:XYZ_Hospital_123");
        toast({
          title: "QR Code Detected!",
          description: "Processing your data...",
        });
        setTimeout(() => stopCamera(), 500); // Turn off camera shortly after scan
      }, 3000); // Simulate a 3-second scan
    }
    return () => clearTimeout(scanTimeout);
  }, [isScanning, hasCameraPermission, toast]);

  const handleShare = () => {
    console.log("Sharing data with:", scannedData);
    toast({
      title: "Data Shared",
      description: `Your basic info has been securely shared.`,
    });
    setScannedData(null);
  };

  const handleCloseDialog = () => {
    setScannedData(null);
  };

  const handleScanAgain = () => {
    setScannedData(null);
    startCamera();
  };

  return (
    <>
      <PageHeader
        title="Scan QR Code"
        subtitle="Scan a code to connect with an organization or share documents."
      />
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 flex flex-col items-center gap-6">
            <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
              {cameraOn ? (
                <>
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    playsInline
                    muted
                  />
                  {isScanning && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                      <ScanLine className="h-24 w-24 text-white/50 animate-pulse" />
                      <p className="mt-4 text-white font-semibold">Scanning...</p>
                    </div>
                  )}
                  {scannedData && !isScanning && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
                      <p className="text-white font-semibold text-lg">
                        Scan Complete!
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center text-muted-foreground/50">
                  {hasCameraPermission === null && isScanning ? (
                    <Loader2 className="h-24 w-24 animate-spin" />
                  ) : (
                    <VideoOff className="h-24 w-24" />
                  )}
                  <p className="mt-2">
                    {hasCameraPermission === null && isScanning
                      ? "Requesting Camera..."
                      : "Camera is off"}
                  </p>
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

            {scannedData ? (
              <Button onClick={handleScanAgain} className="w-full">
                <Camera className="mr-2 h-5 w-5" />
                Scan Again
              </Button>
            ) : cameraOn ? (
              <Button variant="outline" className="w-full" disabled>
                <HelpCircle className="mr-2 h-5 w-5" />
                Position the QR code in the frame
              </Button>
            ) : (
               <Button onClick={startCamera} className="w-full">
                <Camera className="mr-2 h-5 w-5" />
                Start Scan
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={!!scannedData}
        onOpenChange={(isOpen) => !isOpen && handleCloseDialog()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect with Organization</DialogTitle>
            <DialogDescription>
              Do you want to share your basic data (Name, CNIC, Phone) with the
              organization linked to this QR code?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 px-2 bg-muted rounded-md">
            <p className="text-sm font-mono text-muted-foreground break-all">
              {scannedData}
            </p>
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
