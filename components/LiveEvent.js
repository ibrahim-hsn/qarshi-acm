"use client";
import Tile from "./Tile";
import { fmt } from "@/lib/format";
import { useNow } from "@/lib/now";

function getNextEvent(events, now) {
  return events.filter(event => new Date(event.date) >= now).sort((a, b) => new Date(a.date) - new Date(b.date))[0];
}

export function NextEventStatus({ events }) {
  const next = getNextEvent(events, useNow());
  return <p className="status">{next ? `Next: ${next.title}, ${fmt(next.date)}` : "Our first event will be announced soon"}</p>;
}

export function NextEventCard({ events }) {
  const next = getNextEvent(events, useNow());
  return <Tile className="s2 c-cobalt" i={1} href={next ? `/events/${next.id}` : "/events"}>
    <small>Next event</small>
    <h3>{next ? next.title : "First event coming soon"}</h3>
    <p>{next ? `${fmt(next.date)}, ${next.place}` : "Follow updates to hear first."}</p>
  </Tile>;
}
