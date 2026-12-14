import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHead icon="compass" title="Page not found" lead="That page does not exist, but your next trip still does." />
      <section className="section">
        <div className="wrap">
          <Link href="/" className="btn btn-primary btn-lg">Back to home</Link>
        </div>
      </section>
    </>
  );
}
