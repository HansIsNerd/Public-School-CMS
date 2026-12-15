import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type {
  AchievementItem,
  EventItem,
  FacilityItem,
  PostItem,
  ProgramItem,
} from "@/modules/public/data";
import { dayOf, formatDate, formatTime, monthOf } from "@/modules/public/site";
import { Photo } from "./photo";

export function PostCard({ post }: { post: PostItem }) {
  const href = `/berita/${post.slug}`;
  return (
    <article className="group flex h-full flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-2xl">
        <Photo
          image={post.cover}
          className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="mt-5 flex flex-1 flex-col">
        <time dateTime={post.date.toISOString()} className="text-sm text-mute">
          {formatDate(post.date)}
        </time>
        <h3 className="font-display mt-2 text-xl font-semibold leading-snug">
          <Link href={href} className="hover:text-brand">
            {post.title}
          </Link>
        </h3>
        {post.excerpt ? <p className="mt-3 line-clamp-3 text-mute">{post.excerpt}</p> : null}
      </div>
    </article>
  );
}

export function EventRow({ event }: { event: EventItem }) {
  return (
    <article className="flex gap-5 rounded-2xl border border-line bg-white p-5">
      <time
        dateTime={event.startsAt.toISOString()}
        className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-brand text-white"
      >
        <span className="font-display text-3xl font-semibold leading-none">{dayOf(event.startsAt)}</span>
        <span className="mt-1 text-xs uppercase tracking-widest text-gold">{monthOf(event.startsAt)}</span>
      </time>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold leading-snug">{event.title}</h3>
        <ul className="mt-2 space-y-1 text-sm text-mute">
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {formatDate(event.startsAt)}, {formatTime(event.startsAt)}
              {event.endsAt ? ` – ${formatTime(event.endsAt)}` : ""}
            </span>
          </li>
          {event.location ? (
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{event.location}</span>
            </li>
          ) : null}
        </ul>
        {event.description ? <p className="mt-3 text-mute">{event.description}</p> : null}
      </div>
    </article>
  );
}

export function FacilityCard({ facility }: { facility: FacilityItem }) {
  return (
    <article className="group">
      <div className="overflow-hidden rounded-2xl">
        <Photo
          image={facility.image}
          className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="font-display mt-5 text-xl font-semibold">{facility.name}</h3>
      {facility.description ? <p className="mt-2 line-clamp-3 text-mute">{facility.description}</p> : null}
    </article>
  );
}

export function AchievementCard({ item }: { item: AchievementItem }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
      <p className="font-display text-4xl font-semibold text-brand">{item.year}</p>
      <h3 className="mt-4 text-lg font-bold leading-snug">{item.title}</h3>
      {item.level ? (
        <p className="mt-2 inline-flex w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-brand-deep">
          {item.level}
        </p>
      ) : null}
      {item.description ? <p className="mt-3 text-mute">{item.description}</p> : null}
    </article>
  );
}

export function ProgramCard({ program, index }: { program: ProgramItem; index: number }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-7">
      <span className="font-display text-sm font-semibold tracking-widest text-gold">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="font-display mt-4 text-2xl font-semibold leading-snug">{program.name}</h3>
      {program.description ? <p className="mt-3 line-clamp-4 text-mute">{program.description}</p> : null}
    </article>
  );
}