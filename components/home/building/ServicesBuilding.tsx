"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BuildingDrawing } from "@/components/home/building/BuildingDrawing";
import { SERVICES } from "@/constants/services";

export function ServicesBuilding() {
  const [selected, setSelected] = useState(SERVICES[0].slug);

  return (
    <>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <BuildingDrawing selected={selected} onSelect={setSelected} />
        {/* Every summary shares one grid cell, so the height never jumps. */}
        <div className="mt-6 grid">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className={`col-start-1 row-start-1 gap-x-10 gap-y-3 sm:flex sm:items-start sm:justify-between ${service.slug === selected ? "reveal-shown" : "invisible"}`}
            >
              <div className="max-w-lg">
                <h3 className="text-2xl">{service.name}</h3>
                <p className="mt-2 leading-relaxed text-white/85">{service.summary}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                aria-label={`View ${service.name}`}
                className="group mt-2 inline-flex min-h-11 shrink-0 items-center gap-2 font-medium underline-offset-4 outline-white hover:underline sm:mt-0"
              >
                View service
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          const isSelected = service.slug === selected;
          return (
            <li key={service.slug} className="border-t border-white/20">
              <Link
                href={`/services/${service.slug}`}
                onMouseEnter={() => setSelected(service.slug)}
                onFocus={() => setSelected(service.slug)}
                className={`flex min-h-11 items-center gap-4 outline-white transition-[color,padding] duration-300 focus-visible:outline-2 ${isSelected ? "text-white lg:pl-3" : "text-white/75"}`}
              >
                <Icon className="size-5 shrink-0" aria-hidden />
                {service.name}
                <ArrowRight
                  className={`ml-auto size-4 transition-opacity ${isSelected ? "opacity-100" : "opacity-0"}`}
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
