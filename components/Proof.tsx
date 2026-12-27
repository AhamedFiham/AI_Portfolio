"use client";

import Image from "next/image";
import { proof, type Screenshot } from "@/lib/site";
import { Arrow } from "./Icons";
import { useStudio } from "./Studio";

function Original({ shot }: { shot: Screenshot }) {
  const { openShot } = useStudio();
  return <button type="button" className="original" onClick={() => openShot(shot)} aria-label={`See the screenshot: ${shot.alt}`}>See the screenshot <Arrow /></button>;
}

export function Proof() {
  const { reel, account, page } = proof;
  const total = account.instagram + account.facebook;
  const num = (n: number) => n.toLocaleString("en-US");
  const peak = Math.max(...page.trend);
  const points = page.trend.map((v, i) => `${(i / (page.trend.length - 1)) * 400},${118 - (v / peak) * 112}`).join(" ");

  return (
    <div className="proof">
      <article className="proof-reel">
        <Image src="/proof/reel.webp" alt="Frame from the reel: an older woman in a purple bonnet and scarf rests her hand on a man's glowing chest" fill sizes="(max-width: 900px) 100vw, 33vw" />
        <div>
          <p className="proof-big">{reel.views}</p>
          <p>views on a single reel</p>
          <Original shot={reel.shot} />
        </div>
      </article>

      <article className="proof-account">
        <div className="proof-top"><h3>Client account, all views</h3><Original shot={account.shot} /></div>
        <p className="proof-big">{num(total)}</p>
        <div className="split" aria-hidden="true"><i style={{ flexGrow: account.instagram }} /><i style={{ flexGrow: account.facebook }} /></div>
        <dl>
          <div><dt>Instagram</dt><dd>{num(account.instagram)}</dd></div>
          <div><dt>Facebook</dt><dd>{num(account.facebook)}</dd></div>
          <div><dt>Viewers</dt><dd>{num(account.viewers)}</dd></div>
          <div><dt>From non-followers</dt><dd>{account.nonFollowers}</dd></div>
        </dl>
      </article>

      <article className="proof-page">
        <div className="proof-top"><h3>Facebook Page, {page.period}</h3><Original shot={page.shot} /></div>
        <div className="proof-chart">
          <div><p className="proof-big">{page.views}</p><p>views, <b>{page.viewsUp}</b></p></div>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" role="img" aria-label="Daily views over the 28 days, with one large peak and several smaller ones">
            <polygon points={`0,120 ${points} 400,120`} />
            <polyline points={points} />
          </svg>
        </div>
        <dl>
          <div><dt>Engagement</dt><dd>{page.engagement} <b>{page.engagementUp}</b></dd></div>
          <div><dt>New follows</dt><dd>{page.follows} <b>{page.followsUp}</b></dd></div>
        </dl>
      </article>
    </div>
  );
}
