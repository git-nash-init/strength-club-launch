import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import * as QRCode from "qrcode.react";
import gymLogo from "@/assets/gym-logo.png";

const QRPage = () => {
  const navigate = useNavigate();
  
  // The URL for the QR code
  const qrCodeUrl = "https://crm.thestrengthclub.in/public-enquiry";
  
  // Function to download the QR code
  const downloadQRCode = () => {
    const canvas = document.getElementById("qr-code") as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "strength-club-qr-code.png";
      link.href = url;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="outline" 
          onClick={() => navigate("/")}
          className="mb-6 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Join The Strength Club</h1>
            <p className="text-muted-foreground">
              Scan the QR code or click the button below to start your fitness journey with us.
            </p>
          </div>
          
          <Card className="p-8">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center">
                {/* QR Code */}
                <div className="mb-6 p-4 bg-white rounded-lg">
                  <QRCode.QRCodeCanvas
                    id="qr-code"
                    value={qrCodeUrl}
                    size={256}
                    level={"H"}
                    includeMargin={true}
                    imageSettings={{
                      src: gymLogo,
                      excavate: true,
                      width: 48,
                      height: 48,
                    }}
                  />
                </div>
                
                <p className="text-center mb-6 text-muted-foreground">
                  Scan this QR code with your phone camera to access our membership enrollment page.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <Button 
                    onClick={downloadQRCode}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Download QR Code
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => window.open(qrCodeUrl, "_blank")}
                    className="flex-1"
                  >
                    Open Enrollment Page
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Having trouble scanning the QR code? Visit: {qrCodeUrl}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRPage;