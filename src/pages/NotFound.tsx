import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/content/site";

const NotFound = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = `Page not found | ${site.name}`;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main id="main" className="container flex min-h-[100svh] flex-col justify-center py-20">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6" style={{ fontSize: "clamp(3rem, 9vw, 6.5rem)", lineHeight: 0.88 }}>
        This page is not here.
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted-foreground">
        The address may be mistyped, or the page may have moved. The gym is still where it always was.
      </p>
      <div className="mt-9">
        <Link to="/" className="btn btn-primary">
          <ArrowLeft aria-hidden="true" />
          Back to the home page
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
