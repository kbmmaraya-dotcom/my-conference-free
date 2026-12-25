"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    JitsiMeetExternalAPI?: new (
      domain: string,
      options: Record<string, unknown>
    ) => {
      dispose: () => void;
    };
  }
}

export default function MeetingClient({
  room,
  inviteToken,
}: {
  room: string;
  inviteToken: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Checking your invitation…");

  useEffect(() => {
    let api: { dispose: () => void } | undefined;
    let script: HTMLScriptElement | undefined;
    let cancelled = false;

    async function start() {
      const response = await fetch("/api/meeting-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_code: room,
          invite_token: inviteToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.error || "Access denied.");
        return;
      }

      if (!data.domain) {
        setStatus("Jitsi server is not configured.");
        return;
      }

      script = document.createElement("script");
      script.src = `https://${data.domain}/external_api.js`;
      script.async = true;

      script.onload = () => {
        if (
          cancelled ||
          !host.current ||
          !window.JitsiMeetExternalAPI
        ) return;

        api = new window.JitsiMeetExternalAPI!(data.domain, {
          roomName: room,
          parentNode: host.current,
          width: "100%",
          height: "100%",
          userInfo: {
            displayName: data.displayName || "Meeting participant",
          },
          configOverwrite: {
            prejoinPageEnabled: true,
          },
        });

        setStatus("Connected to the public Jitsi service.");
      };

      script.onerror = () => {
        setStatus("Could not load the Jitsi server.");
      };

      document.body.appendChild(script);
    }

    start().catch(() => {
      setStatus("Could not verify meeting access.");
    });

    return () => {
      cancelled = true;
      api?.dispose();
      script?.remove();
    };
  }, [room, inviteToken]);

  return (
    <main className="meeting">
      <header>
        <Link href="/">← My Conference</Link>
        <span>{room}</span>
      </header>

      <p className="status">{status}</p>

      <div className="frame" ref={host} />

      <small>
        My Conference checks your account and invitation before opening
        Jitsi. The public Jitsi service does not enforce this app&apos;s
        invitation restrictions for anyone who independently knows
        the room name.
      </small>
    </main>
  );
}
