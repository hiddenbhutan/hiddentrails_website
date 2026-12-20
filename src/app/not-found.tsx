import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="page band">
      <h1 className="title text-forest-900">This path doesn’t go anywhere.</h1>
      <p className="lead mt-5 mb-8 text-ink-soft">The page you asked for isn’t here. It may have moved.</p>
      <Button asChild>
        <Link href="/">Back to the start</Link>
      </Button>
    </div>
  );
}
