import Image from "next/image";

// Hand-placed scrapbook collage. Each photo gets a grid span and a slight
// rotation so it reads as pinned-up rather than a tidy grid. Under 700px the
// CSS collapses this to a simple two-column masonry with no rotation.
const photos = [
  {
    src: "/images/collage/anay-tulips-keukenhof.jpg",
    alt: "Me at a tulip garden in a gray quarter zip",
    className: "c1",
  },
  {
    src: "/images/collage/anay-prom-friends.jpg",
    alt: "Friends holding me up in suits before prom",
    className: "c2",
  },
  {
    src: "/images/collage/anay-couple-park.jpg",
    alt: "Me and my girlfriend at a park",
    className: "c3",
  },
  {
    src: "/images/collage/anay-family-waterfall.jpg",
    alt: "With my parents on a hike near a waterfall",
    className: "c4",
  },
  {
    src: "/images/collage/anay-river-friends.jpg",
    alt: "River selfie with friends",
    className: "c5",
  },
  {
    src: "/images/collage/anay-prom-couple.jpg",
    alt: "Me and my date at prom",
    className: "c6",
  },
  {
    src: "/images/collage/anay-family-stadium.jpg",
    alt: "With my parents in stadium seats",
    className: "c7",
  },
  {
    src: "/images/collage/anay-campus-backpack.jpg",
    alt: "Me on a college campus with a backpack",
    className: "c8",
  },
];

export default function Collage() {
  return (
    <div className="collage" role="group" aria-label="Photos of me, friends, and family">
      {photos.map((photo) => (
        <figure key={photo.src} className={`collage-item ${photo.className}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 700px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        </figure>
      ))}
    </div>
  );
}
