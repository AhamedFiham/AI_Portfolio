"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { site, type Screenshot } from "@/lib/site";
import type { Work } from "@/lib/work";
import { Close } from "./Icons";

type StudioValue = { openBrief: () => void; openVideo: (w: Work) => void; openShot: (s: Screenshot) => void };
const Ctx = createContext<StudioValue>({ openBrief() {}, openVideo() {}, openShot() {} });
export const useStudio = () => useContext(Ctx);

export function Studio({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<Work | null>(null);
  const [shot, setShot] = useState<Screenshot | null>(null);
  const [brief, setBrief] = useState(false);
  return (
    <Ctx.Provider value={{ openBrief: () => setBrief(true), openVideo: setVideo, openShot: setShot }}>
      {children}
      <Modal open={!!video} onClose={() => setVideo(null)} className="modal-video" label={video?.title ?? "Video"}>
        {video && (
          <video
            key={video.id}
            className={video.wide ? "wide" : ""}
            src={`/media/${video.id}.mp4`}
            poster={`/media/${video.id}.jpg`}
            controls autoPlay playsInline
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
          />
        )}
      </Modal>
      <Modal open={!!shot} onClose={() => setShot(null)} className="modal-shot" label={shot?.alt ?? "Screenshot"}>
        {shot && <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} unoptimized />}
      </Modal>
      <Modal open={brief} onClose={() => setBrief(false)} className="modal-brief" label="Start a project">
        <Brief />
      </Modal>
    </Ctx.Provider>
  );
}

function Modal({ open, onClose, className, label, children }: { open: boolean; onClose: () => void; className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle("locked", open);
    return () => document.documentElement.classList.remove("locked");
  }, [open]);
  return (
    <dialog ref={ref} className={`modal ${className}`} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        {children}
        <button type="button" className="round modal-close" onClick={onClose} aria-label="Close"><Close /></button>
      </div>
    </dialog>
  );
}

const kinds = ["UGC video", "Ad", "Drama series", "Animation", "Not sure yet"];

function Brief() {
  const [status, setStatus] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hi ${site.name}, I'd like to start a project.\n\nName: ${f.get("name")}\nVideo: ${f.get("kind")}\nReach me at: ${f.get("contact")}\n\n${f.get("details")}`;
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (via === "whatsapp") {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("WhatsApp opened with your brief. Press send there to reach us.");
    } else if (via === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New video project")}&body=${encodeURIComponent(text)}`;
      setStatus("Your email app opened with the brief. Press send there to reach us.");
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setStatus("Brief copied. Paste it into a message to us.");
      } catch {
        setStatus("Your browser blocked copying. Select the text and copy it by hand.");
      }
    }
  }

  return (
    <form className="brief" onSubmit={send}>
      <h2>Start a project</h2>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Email or phone<input name="contact" required /></label>
      <fieldset>
        <legend>What do you want to make?</legend>
        <div className="kinds">
          {kinds.map((k, i) => (
            <label key={k}><input type="radio" name="kind" value={k} defaultChecked={i === 0} /><span>{k}</span></label>
          ))}
        </div>
      </fieldset>
      <label>Tell us about it<textarea name="details" rows={4} placeholder="The product or story, who it's for, and where it will run" required /></label>
      <div className="brief-actions">
        {site.whatsapp && <button className="btn btn-blue" value="whatsapp">Send on WhatsApp</button>}
        {site.email && <button className={site.whatsapp ? "btn btn-soft" : "btn btn-blue"} value="email">Send by email</button>}
        {!site.whatsapp && !site.email && <button className="btn btn-blue" value="copy">Copy brief</button>}
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
