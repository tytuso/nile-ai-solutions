import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ministryUrl } from "@/lib/site";

export function Ministry() {
  return (
    <section id="clients" className="case split wrap section">
      <div className="case-visual">
        <Image
          className="case-photo"
          src="/showcase/ministry-workshop.webp"
          alt="Ministry workshop for district leaders in Gulu"
          width={900}
          height={600}
          sizes="(max-width:800px) 93vw, 50vw"
        />
        <Image
          className="case-ui"
          src="/showcase/explorer.webp"
          alt="Ministry directory for finding a local government office"
          width={1280}
          height={830}
          sizes="(max-width:800px) 62vw, 31vw"
        />
      </div>
      <div className="copy">
        <p className="label">Client work &nbsp; / &nbsp; Public sector</p>
        <h2>Ministry of Local Government</h2>
        <p>
          How can a citizen find the right office or get an answer without
          searching through dozens of pages?
        </p>
        <p>
          We modernised the Ugandan Ministry’s website and integrated NileFlow
          Go, an assistant that helps visitors find public information.
        </p>
        <div className="actions">
          <a className="btn ink" href={ministryUrl + "talk-to-us/"}>
            Try the assistant <ArrowUpRight size={17} />
          </a>
          <a className="go" href={ministryUrl}>
            Visit website <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
