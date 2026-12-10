import Image from "next/image";
import { fullPageOf } from "@/data/projects";

/**
 * Una web real dentro de una notebook que se recorre sola, de arriba hacia abajo, más la misma web en un celular.
 * La captura de página completa se mueve con CSS (`.site-scroll`); con movimiento reducido queda quieta arriba.
 */
export default function SiteViewer({
  id,
  name,
  image,
  priority = false,
  className = "",
}: {
  id: string;
  name: string;
  /** Captura de la parte de arriba, de respaldo si no hay una de página completa. */
  image: string;
  priority?: boolean;
  className?: string;
}) {
  const full = fullPageOf(id);

  return (
    <div className={`site-viewer lid-stage relative mx-auto w-full max-w-2xl pb-8 ${className}`}>
      <div className="laptop-screen lid">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-md bg-night [container-type:size]">
          {full ? (
            <Image
              src={full.src}
              alt={`Recorrido de la web de ${name} en computadora`}
              width={full.width}
              height={full.height}
              priority={priority}
              sizes="(min-width: 1024px) 660px, 92vw"
              className="site-scroll block h-auto w-full"
            />
          ) : (
            <Image
              src={image}
              alt={`Web de ${name} en computadora`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 660px, 92vw"
              className="object-cover object-top"
            />
          )}
        </div>
      </div>
      <div className="laptop-base" />

      <div className="parallax-y phone absolute -bottom-1 -right-1 w-[25%] !rounded-[20px] !p-[5px] sm:-right-5 sm:w-[21%] sm:!rounded-[30px] sm:!p-[7px]">
        <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[15px] bg-night sm:rounded-[23px]">
          <Image
            src={`/screenshots/mobile/${id}.webp`}
            alt={`Web de ${name} en celular`}
            fill
            sizes="160px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
