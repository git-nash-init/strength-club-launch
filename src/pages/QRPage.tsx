import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { logo } from "@/content/images";
import { site } from "@/content/site";

const QR_ID = "join-qr-code";

const QRPage = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = `Join | ${site.name}`;
    return () => {
      document.title = previous;
    };
  }, []);

  const downloadQRCode = () => {
    const canvas = document.getElementById(QR_ID) as HTMLCanvasElement | null;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "strength-club-join-qr.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="flex min-h-[100svh] flex-col">
      <header className="container flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <img src={logo.small} srcSet={`${logo.small} 1x, ${logo.medium} 2x`} alt="" width={44} height={44} className="h-10 w-10" />
          <span className="font-display text-xl font-semibold uppercase leading-none tracking-wide">The Strength Club</span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-2 text-[0.9375rem] text-foreground/80 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="link pb-0.5">Back to the site</span>
        </Link>
      </header>

      <main id="main" className="container flex flex-1 items-center py-12 md:py-16">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow">Join</p>
            <h1 className="mt-6" style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)", lineHeight: 0.88 }}>
              Scan to sign up.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Point your phone camera at the code to open the enquiry form. Fill in your details and the front desk
              will take it from there.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={site.enquiryUrl} className="btn btn-primary">
                Open the form
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
              <button type="button" onClick={downloadQRCode} className="btn btn-outline">
                <Download aria-hidden="true" />
                Download code
              </button>
            </div>
            <p className="mt-8 break-all text-sm text-muted-foreground">
              Can't scan? Go to{" "}
              <a href={site.enquiryUrl} className="link pb-0.5 text-foreground">
                {site.enquiryUrl.replace("https://", "")}
              </a>
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm bg-white p-5 md:p-7">
            <QRCodeCanvas
              id={QR_ID}
              value={site.enquiryUrl}
              size={640}
              level="H"
              marginSize={2}
              imageSettings={{ src: logo.medium, excavate: true, width: 128, height: 128 }}
              style={{ width: "100%", height: "auto", display: "block" }}
              role="img"
              aria-label="QR code that opens The Strength Club enquiry form"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default QRPage;
