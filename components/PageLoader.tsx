/**
 * Full-screen brand loader shown until the page finishes loading.
 *
 * Resilience by design:
 * - The overlay's critical layout (fixed, full-screen, paper background, z-top)
 *   is set via an inline `style` attribute, so it covers the screen on first
 *   parse even before the <style> block or the Tailwind/JS bundles apply.
 * - It is hidden by adding the `aa-hide` class (never removed from the DOM), so
 *   it never conflicts with React hydration.
 * - In production the inline script hides it on `DOMContentLoaded`: the CSS is a
 *   render-blocking <link>, so the page is already styled by then, and waiting
 *   for window `load` (every image) was holding back LCP / Speed Index. In dev,
 *   CSS is injected by JS, so it waits for `load` to avoid an unstyled flash.
 *   A short minimum display time and a hard timeout cap mean it can never get
 *   stuck on screen.
 */
import { SITE } from "@/lib/content";

const READY_EVENT = process.env.NODE_ENV === "production" ? "DOMContentLoaded" : "load";
const READY_STATE = process.env.NODE_ENV === "production" ? "interactive" : "complete";

export function PageLoader() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
#aa-loader.aa-hide{opacity:0!important;visibility:hidden!important;pointer-events:none!important;}
#aa-loader .aa-logo{width:160px;height:auto;animation:aa-pulse 1.9s ease-in-out infinite;}
@keyframes aa-pulse{0%,100%{opacity:.72;}50%{opacity:1;}}
#aa-loader .aa-bar{position:relative;width:150px;height:2px;background:rgba(11,18,32,.1);border-radius:2px;overflow:hidden;}
#aa-loader .aa-bar i{position:absolute;left:-40%;top:0;width:40%;height:100%;background:#0FB5BA;border-radius:2px;animation:aa-slide 1.1s ease-in-out infinite;}
@keyframes aa-slide{0%{left:-40%;}100%{left:110%;}}
@media (prefers-reduced-motion:reduce){#aa-loader .aa-arch{animation:none;stroke-dashoffset:0;}#aa-loader .aa-bar i{animation:none;left:0;width:100%;opacity:.6;}}
`,
        }}
      />
      <div
        id="aa-loader"
        aria-hidden="true"
        role="presentation"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F7F9FB",
          transition: "opacity .5s ease, visibility .5s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="aa-logo"
            src="/images/brand/logo-primary.webp"
            alt={SITE.name}
            width={500}
            height={240}
            fetchPriority="high"
          />
          <div className="aa-bar">
            <i />
          </div>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var e=document.getElementById('aa-loader');if(!e)return;var s=Date.now(),MIN=300,CAP=4000,done=false;function hide(){if(done)return;done=true;var w=Math.max(0,MIN-(Date.now()-s));setTimeout(function(){e.classList.add('aa-hide');},w);}var r=document.readyState;if(r==='complete'||r==='${READY_STATE}'){hide();}else{(${READY_EVENT === "load" ? "window" : "document"}).addEventListener('${READY_EVENT}',hide);}setTimeout(hide,CAP);})();`,
        }}
      />
    </>
  );
}
