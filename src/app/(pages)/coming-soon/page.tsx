import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className=" max-w-xl mx-auto my-20 rounded-lg shadow-md bg-white py-10 sm:px-10 px-4">
      <div className="flex flex-col gap-4 items-center">
        <h1 className="text-3xl mb-2 text-center font-semibold text-primary">
          Coming soon
        </h1>
        <p className="text-center">
          This page is under construction. Thank you for your patience.
        </p>
        <Link
          href="/"
          className="border text-center border-primary bg-sage rounded-lg py-1 px-3 cursor-pointer shadow-md hover:bg-primary-hover hover:text-white w-50"
        >
          Back to home page
        </Link>
      </div>
    </div>
  );
}
