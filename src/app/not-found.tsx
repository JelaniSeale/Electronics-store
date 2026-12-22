import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="heading">Page not found</h1>
      <Link href="/" className="btn btn-dark mt-6">Back to the store</Link>
    </div>
  );
}
