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

export function UserQrCode() {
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
            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FlowIDQ-UserID-12345"
            alt="User QR Code"
            width={150}
            height={150}
            data-ai-hint="qr code"
          />
        </div>
        <Button className="w-full">
          <Share2 className="mr-2 h-4 w-4" />
          Share My Code
        </Button>
      </CardContent>
    </Card>
  );
}
