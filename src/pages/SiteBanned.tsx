import { Helmet } from "react-helmet-async";
import { ShieldAlert } from "lucide-react";

/**
 * Temporary takedown notice — shown on every route while the site is offline.
 * The full site (Index, TopicPage, CaseStudies) is kept in the codebase and
 * can be restored by reverting the routes in App.tsx.
 */
const SiteBanned = () => (
  <main
    id="main-content"
    className="min-h-screen flex items-center justify-center bg-background px-6"
  >
    <Helmet>
      <title>Website Unavailable | Impexus</title>
      <meta
        name="description"
        content="This website is currently unavailable."
      />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>

    <div className="text-center max-w-md">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <ShieldAlert className="h-8 w-8 text-destructive" aria-hidden="true" />
      </div>
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
        This Website Has Been Banned
      </h1>
      <p className="text-muted-foreground leading-relaxed">
        Access to this website has been suspended and it is no longer
        available to the public.
      </p>
    </div>
  </main>
);

export default SiteBanned;
