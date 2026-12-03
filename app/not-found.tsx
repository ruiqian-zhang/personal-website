import { Text } from "./language";
import Link from "next/link";
import { YarnCat } from "./yarn-cat";

export default function NotFound() {
  return (
    <article className="not-found-page">
      <h1><Text>{"Page not found"}</Text></h1>
      <div className="not-found-content">
        <YarnCat />
        <p><Text>{"This page doesn’t exist."}</Text>{" "}<Link href="/"><Text>{"Return to About"}</Text></Link>.</p>
      </div>
    </article>
  );
}

