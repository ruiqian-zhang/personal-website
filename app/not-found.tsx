import { Text } from "./language";
import Link from "next/link";
import { SleepingOwl } from "./sleeping-owl";

export default function NotFound() {
  return (
    <article className="not-found-page">
      <h1><Text>{"Page not found"}</Text></h1>
      <div className="blog-placeholder">
        <SleepingOwl />
        <p><Text>{"This page doesn’t exist."}</Text>{" "}<Link href="/"><Text>{"Return to About"}</Text></Link>.</p>
      </div>
    </article>
  );
}

