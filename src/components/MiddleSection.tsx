"use client";

import { useTranslation } from "@/context/LanguageContext";
import MarqueeRow from "./MarqueeRow";
import ProfileCard from "./ProfileCard";

const TOP_INFLUENCERS: Array<{
  name: string;
  views: string;
  tikTok: string;
  imageSrc: string;
  imageAlt: string;
  highlighted?: boolean;
}> = [
  {
    name: "A Breeze",
    views: "630.5k",
    tikTok: "1.4M",
    imageSrc: "https://i.pravatar.cc/80?img=1",
    imageAlt: "A Breeze",
    highlighted: false,
  },
  {
    name: "Valenmadanes",
    views: "609k",
    tikTok: "316.5k",
    imageSrc: "https://i.pravatar.cc/80?img=2",
    imageAlt: "Valenmadanes",
    highlighted: false,
  },
  {
    name: "Rodrirumi",
    views: "523k",
    tikTok: "412k",
    imageSrc: "https://i.pravatar.cc/80?img=3",
    imageAlt: "Rodrirumi",
    highlighted: true,
  },
  {
    name: "MartinaS",
    views: "445k",
    tikTok: "289k",
    imageSrc: "https://i.pravatar.cc/80?img=4",
    imageAlt: "MartinaS",
  },
  {
    name: "Melaagerdau",
    views: "398k",
    tikTok: "201k",
    imageSrc: "https://i.pravatar.cc/80?img=5",
    imageAlt: "Melaagerdau",
  },
  {
    name: "Mila",
    views: "356k",
    tikTok: "187k",
    imageSrc: "https://i.pravatar.cc/80?img=6",
    imageAlt: "Mila",
  },
  {
    name: "Luis Villasmi",
    views: "623K",
    tikTok: "429k",
    imageSrc: "https://i.pravatar.cc/80?img=7",
    imageAlt: "Luis Villasmi",
  },
  {
    name: "Creator Eight",
    views: "512k",
    tikTok: "310k",
    imageSrc: "https://i.pravatar.cc/80?img=8",
    imageAlt: "Creator Eight",
  },
];

const NEW_CREATORS = [
  {
    name: "MartinaS",
    views: "445k",
    tikTok: "289k",
    imageSrc: "https://i.pravatar.cc/80?img=4",
    imageAlt: "MartinaS",
  },
  {
    name: "Melaagerdau",
    views: "398k",
    tikTok: "201k",
    imageSrc: "https://i.pravatar.cc/80?img=5",
    imageAlt: "Melaagerdau",
  },
  {
    name: "Mila",
    views: "356k",
    tikTok: "187k",
    imageSrc: "https://i.pravatar.cc/80?img=6",
    imageAlt: "Mila",
  },
  {
    name: "Rodrirumi",
    views: "523k",
    tikTok: "412k",
    imageSrc: "https://i.pravatar.cc/80?img=3",
    imageAlt: "Rodrirumi",
  },
  {
    name: "Valenmadanes",
    views: "609k",
    tikTok: "316.5k",
    imageSrc: "https://i.pravatar.cc/80?img=2",
    imageAlt: "Valenmadanes",
  },
  {
    name: "A Breeze",
    views: "630.5k",
    tikTok: "1.4M",
    imageSrc: "https://i.pravatar.cc/80?img=1",
    imageAlt: "A Breeze",
  },
  {
    name: "Luis Villasmi",
    views: "623K",
    tikTok: "432K",
    imageSrc: "https://i.pravatar.cc/80?img=7",
    imageAlt: "Luis Villasmi",
  },
  {
    name: "New Creator",
    views: "312k",
    tikTok: "156k",
    imageSrc: "https://i.pravatar.cc/80?img=9",
    imageAlt: "New Creator",
  },
];

export default function MiddleSection() {
  const { t } = useTranslation();

  return (
    <section
      className="relative w-full py-16 md:py-24"
      style={{
        background: "linear-gradient(to right, #4D0259, #32006A)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* TOP INFLUENCERS */}
        <div className="mb-14 md:mb-20">
          <h2 className="mb-6 text-left text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
            {t("middle.topInfluencers")}
          </h2>
          <MarqueeRow>
            {TOP_INFLUENCERS.map((p) => (
              <ProfileCard
                key={p.name + p.views}
                name={p.name}
                views={p.views}
                tikTokOrMetric={p.tikTok}
                imageSrc={p.imageSrc}
                imageAlt={p.imageAlt}
                highlighted={p.highlighted}
              />
            ))}
          </MarqueeRow>
        </div>

        {/* NEW CREATORS */}
        <div>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
              {t("middle.newCreators")}
            </h2>
            <span className="text-2xl font-bold text-white md:text-3xl">
              662+
            </span>
          </div>
          <MarqueeRow>
            {NEW_CREATORS.map((p) => (
              <ProfileCard
                key={p.name + p.views + "new"}
                name={p.name}
                views={p.views}
                tikTokOrMetric={p.tikTok}
                imageSrc={p.imageSrc}
                imageAlt={p.imageAlt}
              />
            ))}
          </MarqueeRow>
        </div>
      </div>
    </section>
  );
}
