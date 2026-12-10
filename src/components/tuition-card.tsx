import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, CalendarDays } from "lucide-react";
import type { Tuition } from "@/lib/types";
import { money } from "@/lib/api";
export default function TuitionCard({ item }: { item: Tuition }) {
  return (
    <article className="tuition-card">
      <Link href={`/tuitions/${item._id}`} className="tuition-image">
        <Image
          src={
            item.bannerImage ||
            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900"
          }
          alt={item.title}
          width={900}
          height={600}
          unoptimized
        />
        <span className="image-tag">{item.mode}</span>
      </Link>
      <div className="tuition-card-body">
        <div className="eyebrow">
          {item.subject} <span>·</span> {item.classLevel}
        </div>
        <h3>
          <Link href={`/tuitions/${item._id}`}>{item.title}</Link>
        </h3>
        <div className="tuition-meta">
          <span>
            <MapPin size={14} />
            {item.location || "Flexible location"}
          </span>
          <span>
            <CalendarDays size={14} />
            {item.daysPerWeek} days/week
          </span>
        </div>
        <div className="tuition-card-bottom">
          <div>
            <small>Monthly fee</small>
            <strong>{money(item.monthlyFee)}</strong>
          </div>
          <Link
            className="round-link"
            href={`/tuitions/${item._id}`}
            aria-label="View details"
          >
            <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="tutor-line">
          <span className="mini-avatar">{item.tutorName?.[0] || "M"}</span>
          <span>
            Mentor <b>{item.tutorName}</b>
          </span>
          <span className="verified">● Verified listing</span>
        </div>
      </div>
    </article>
  );
}
