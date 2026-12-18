import Link from "next/link";

type BackButtonProps = {
  href?: string;
  label?: string;
};

const BackButton = ({ href = "/catalog", label = "Back to stays" }: BackButtonProps) => (
  <Link
    href={href}
    className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-teal-600"
  >
    <span aria-hidden="true">←</span>
    {label}
  </Link>
);

export default BackButton;
