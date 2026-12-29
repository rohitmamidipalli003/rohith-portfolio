import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title: "Mamidipalli Rohith Kumar | Aspiring Software Developer",
      },
      {
        name: "description",
        content:
          "Explore the portfolio of Mamidipalli Rohith Kumar, a BCA graduate interested in Python, JavaScript, web development, and software engineering.",
      },
      {
        property: "og:title",
        content: "Mamidipalli Rohith Kumar | Aspiring Software Developer",
      },
      {
        property: "og:description",
        content:
          "Explore the portfolio of Mamidipalli Rohith Kumar, a BCA graduate interested in Python, JavaScript, web development, and software engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function Index() {
  return <Portfolio />;
}
