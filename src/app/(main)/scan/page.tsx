import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Camera, HelpCircle } from "lucide-react";

export default function ScanPage() {
  return (
    <>
      <PageHeader
        title="Scan QR Code"
        subtitle="Scan a code to connect with an organization or share documents."
      />
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 flex flex-col items-center gap-6">
            <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center">
              <Camera className="h-24 w-24 text-muted-foreground/50" />
            </div>
            <p className="text-center text-muted-foreground">
              Position the QR code within the frame to scan it.
            </p>
            <Button size="lg" className="w-full">
              <Camera className="mr-2 h-5 w-5" />
              Start Scanning
            </Button>
            <Button variant="outline" className="w-full">
              <HelpCircle className="mr-2 h-5 w-5" />
              Scanning Help
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
