import { Trees } from "@/components/drawings/Outdoors";
import { ROOM_HEIGHT, ROOMS } from "@/components/drawings/rooms";
import styles from "./Drawings.module.css";

// One room from the Home building on its own, standing on a floor. It fills its parent,
// which must be positioned. Unlit rooms light up when a parent with "group" is hovered.
export function RoomScene({ slug, isLit = false }: { slug: string; isLit?: boolean }) {
  const room = ROOMS.find((item) => item.slug === slug);

  return (
    <div aria-hidden className="absolute inset-0 bg-accent">
      <div className="absolute inset-x-0 bottom-0 h-[18%] border-t-2 border-primary/30 bg-primary/10" />
      <svg
        // Landscaping has no room, so it shows the pair of trees left of the building.
        viewBox={room ? `-4 -4 ${room.width + 8} ${ROOM_HEIGHT + 4}` : "-40 360 230 160"}
        preserveAspectRatio="xMidYMax meet"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute bottom-[18%] ${styles.scene} ${isLit ? `inset-x-[10%] h-[52%] w-[80%] lg:left-[22%] lg:w-[70%] ${styles.lit}` : "inset-x-[8%] h-[68%] w-[84%]"}`}
      >
        {room ? <room.Drawing /> : <Trees />}
      </svg>
    </div>
  );
}
