import Image from "next/image";

type PortraitCardProps = {
  src: string;
  alt: string;
  name: string;
  role: string;
  priority?: boolean;
};

export function PortraitCard({ src, alt, name, role, priority }: PortraitCardProps) {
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
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/80 to-transparent p-5 pt-16 text-white">
        <span className="block font-display text-xl font-extrabold">{name}</span>
        <span className="block text-sm">{role}</span>
      </figcaption>
    </figure>
  );
}
