import Image from "next/image";

type PortraitCardProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export function PortraitCard({ src, alt, priority }: PortraitCardProps) {
  return (
    <figure className="relative mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-3xl lg:max-w-none">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={1000}
        priority={priority}
        className="size-full object-cover"
      />
    </figure>
  );
}
