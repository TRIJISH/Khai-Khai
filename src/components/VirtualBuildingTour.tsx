import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Maximize2 } from 'lucide-react';
import { FLOORS, type FloorInfo } from '../data/palaceData';
import { PalaceImage } from './AlponaMotifs';
import { LightboxModal } from './LightboxModal';

interface VirtualBuildingTourProps {
  initialFloorSlug?: FloorInfo['slug'];
}

export function VirtualBuildingTour({
  initialFloorSlug = 'reception',
}: VirtualBuildingTourProps) {
  const startIdx = Math.max(
    0,
    FLOORS.findIndex((f) => f.slug === initialFloorSlug)
  );
  const [activeFloorIdx, setActiveFloorIdx] = useState(startIdx);
  const activeFloor = FLOORS[activeFloorIdx];
  const [selectedHotspotId, setSelectedHotspotId] = useState(
    activeFloor.hotspots[0]?.id ?? ''
  );
  const [zoomOpen, setZoomOpen] = useState(false);

  const selectFloor = (index: number) => {
    setActiveFloorIdx(index);
    setSelectedHotspotId(FLOORS[index].hotspots[0]?.id ?? '');
  };

  const activeHotspot =
    activeFloor.hotspots.find((h) => h.id === selectedHotspotId) ??
    activeFloor.hotspots[0];

  const prevFloor = activeFloorIdx > 0 ? FLOORS[activeFloorIdx - 1] : null;
  const nextFloor =
    activeFloorIdx < FLOORS.length - 1 ? FLOORS[activeFloorIdx + 1] : null;

  return (
    <div
      className="bg-[#171412] border border-[#C89B36] p-3 md:p-5 text-[#F5EBD7]"
      data-testid="virtual-building-tour"
    >
      {/* Floor Stepper Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#C89B36]/30">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C89B36]">
          <Compass className="w-4 h-4 shrink-0" />
          <span>Explore the Building · Five-Floor Walkthrough</span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Palace Floors">
          {FLOORS.map((floor, idx) => {
            const isActive = idx === activeFloorIdx;
            return (
              <button
                key={floor.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectFloor(idx)}
                className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C89B36] text-[#171412]'
                    : 'bg-[#171412] text-[#F5EBD7]/85 border border-[#C89B36]/40 hover:border-[#C89B36] hover:text-[#FFFFFF]'
                }`}
              >
                {floor.floorLevel.replace(' Floor', '')} · {floor.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Panoramic Image Stage + Interactive Hotspots */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#C89B36]/40 bg-[#171412]">
        <PalaceImage
          src={activeFloor.heroImage}
          alt={`${activeFloor.floorLevel} — ${activeFloor.name}: ${activeFloor.heroAlt}`}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="eager"
          fallbackTitle={`${activeFloor.floorLevel} — ${activeFloor.name}`}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-transparent to-[#171412]/30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Room Hotspots */}
        {activeFloor.hotspots.map((spot) => {
          const isSelected = activeHotspot?.id === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedHotspotId(spot.id)}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              aria-pressed={isSelected}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium tracking-wide border transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#8E2025] text-[#FFFFFF] border-[#FFFFFF]'
                  : 'bg-[#171412]/90 text-[#F5EBD7] border-[#C89B36] hover:bg-[#C89B36] hover:text-[#171412]'
              }`}
            >
              {spot.label}
            </button>
          );
        })}

        {/* Fullscreen Trigger */}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Open full-screen view of ${activeFloor.name}`}
          className="absolute top-3 right-3 px-3 py-2 bg-[#171412]/90 border border-[#C89B36]/70 text-[#F5EBD7] text-xs flex items-center gap-1.5 hover:bg-[#C89B36] hover:text-[#171412] transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Full View</span>
        </button>

        {/* Bottom Architectural Note Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-col md:flex-row md:items-end justify-between gap-3 pointer-events-none">
          <div className="bg-[#171412]/90 border border-[#C89B36]/50 px-4 py-3 max-w-xl pointer-events-auto">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C89B36]">
              {activeFloor.floorLevel} · {activeFloor.capacityLabel}
            </p>
            <h3 className="font-serif text-lg md:text-xl text-[#FFFFFF] mt-0.5">
              {activeHotspot ? activeHotspot.label : activeFloor.name}
            </h3>
            <p className="text-xs md:text-sm text-[#F5EBD7]/85 mt-1 leading-relaxed">
              {activeHotspot ? activeHotspot.detail : activeFloor.subtitle}
            </p>
          </div>
          <Link
            to={activeFloor.path}
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors whitespace-nowrap shrink-0 self-start md:self-end"
          >
            <span>Enter {activeFloor.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Honest walkthrough disclosure + floor-to-floor stairs */}
      <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#F5EBD7]/75">
        <p>
          Image-based architectural walkthrough using curated high-resolution palace photographs (not a 360° equirectangular stitch). Select hotspots inside each room or move floor-by-floor.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          {prevFloor && (
            <button
              type="button"
              onClick={() => selectFloor(activeFloorIdx - 1)}
              className="px-3 py-1.5 border border-[#C89B36]/40 text-[#F5EBD7] hover:border-[#C89B36] whitespace-nowrap cursor-pointer"
            >
              Downstairs: {prevFloor.name}
            </button>
          )}
          {nextFloor && (
            <button
              type="button"
              onClick={() => selectFloor(activeFloorIdx + 1)}
              className="px-3 py-1.5 border border-[#C89B36] text-[#C89B36] hover:bg-[#C89B36] hover:text-[#171412] whitespace-nowrap cursor-pointer"
            >
              Upstairs: {nextFloor.name}
            </button>
          )}
        </div>
      </div>

      <LightboxModal
        item={
          zoomOpen
            ? {
                title: `${activeFloor.floorLevel} — ${activeFloor.name}`,
                caption: activeFloor.description,
                imageSrc: activeFloor.heroImage,
              }
            : null
        }
        onClose={() => setZoomOpen(false)}
      />
    </div>
  );
}
