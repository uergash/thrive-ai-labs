import Image from "next/image";

type Props = { className?: string };

export default function ThriveLogo({ className = "" }: Props) {
  return (
    <Image
      src="/thrive-logo.png"
      alt="Thrive"
      width={420}
      height={200}
      className={className}
      priority
    />
  );
}
