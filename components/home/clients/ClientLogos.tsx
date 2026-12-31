import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CLIENTS } from "@/constants/clients";
import styles from "./ClientLogos.module.css";

// The logos have white backgrounds, so this strip stays white.
function LogoList({ isCopy = false }: { isCopy?: boolean }) {
  return (
    <ul
      aria-hidden={isCopy}
      className={`flex shrink-0 gap-4 pr-4 motion-reduce:shrink motion-reduce:flex-wrap ${isCopy ? "motion-reduce:hidden" : ""}`}
    >
      {CLIENTS.map((client) => (
        <li
          key={client.name}
          className="flex h-20 w-40 shrink-0 items-center justify-center p-4"
        >
          <Image
            src={client.logo}
            alt={isCopy ? "" : client.name}
            width={client.width}
            height={client.height}
            sizes="128px"
            loading="eager"
            fetchPriority="low"
            className="size-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

export function ClientLogos() {
  return (
    <section className="border-b">
      <Reveal
        isOnLoad
        className="mx-auto grid max-w-7xl items-center gap-x-8 gap-y-4 px-6 py-6 lg:grid-cols-[auto_1fr] lg:px-8"
      >
        <h2 className="text-2xl">Our clients</h2>
        <div className="min-w-0 overflow-hidden motion-safe:mask-x-from-95%">
          <div className={`flex ${styles.track}`}>
            <LogoList />
            <LogoList isCopy />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
