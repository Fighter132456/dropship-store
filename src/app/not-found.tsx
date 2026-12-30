import Link from "next/link";
import { isPolishLegal } from "@/lib/legal-content";
import { getTenant } from "@/lib/tenant";

export default async function NotFound() {
  const tenant = await getTenant();
  const polish = !!tenant && isPolishLegal(tenant);
  // the store's own text colour (from the body), readable on any store's background
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold">{polish ? "Nie znaleziono strony" : "Page not found"}</h1>
      <p className="mt-3">{polish ? "Strona, której szukasz, nie istnieje." : "The page you requested does not exist."}</p>
      <Link href="/" className="mt-4 inline-flex min-h-11 items-center px-2 font-medium underline">
        {polish ? "Wróć do sklepu" : "Back to store"}
      </Link>
    </main>
  );
}
