"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="heading">Something went wrong</h1>
      <p className="mt-2 text-neutral-500">Please try again.</p>
      <button type="button" className="btn btn-dark mt-6" onClick={reset}>Try again</button>
    </div>
  );
}
