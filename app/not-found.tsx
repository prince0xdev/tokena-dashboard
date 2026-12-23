import Link from "next/link";
import { buttonVariants } from "@heroui/styles";

export default function NotFound() {
  return (
    <div className="page py-24">
      <h1 className="wide text-4xl font-bold">This page does not exist</h1>
      <p className="mt-4 text-lg text-muted">It may have been part of the first version of Tokena.</p>
      <Link href="/" className={`${buttonVariants({ size: "lg" })} mt-8`}>
        Go to the markets
      </Link>
    </div>
  );
}
