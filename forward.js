// The old GitHub Pages addresses of three jmpar websites, kept as forwarding
// pages after the sites moved to Cloudflare Pages on jmpar.com (2026-12).
// Everything else on this site (the home page, the other projects' own
// Pages sites) is untouched.
//
// A browser keeps what a site saved under the address it was saved at, so a
// move would leave every reader's DXDial logbook, Baseball Register
// favorites and DeepSky settings behind. These pages are the only place that
// can still read them (they share the old address), so each one packs its
// site's saved keys into ?carry= on the link to the new address, where the
// site unpacks them once. The rest of the old link (the path and the #/…
// route) comes along, so a bookmark to a station or a player still lands on
// it.

const SITES = {
  "astrotonight-web": { to: "https://deepsky.jmpar.com", name: "DeepSky Tonight", keys: /^deepsky\./ },
  "baseball-records": { to: "https://baseball.jmpar.com", name: "Baseball Register", keys: /^baseball-records:/ },
  "dxdial": { to: "https://dxdial.jmpar.com", name: "DXDial", keys: /^(dxdial|radio-stations)\./ },
};

// Too long for a link: offer the saved data as a file instead.
const LIMIT = 400000;

function pack(keys) {
  const saved = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (keys.test(k)) saved[k] = localStorage.getItem(k);
    }
  } catch { /* no storage: nothing to carry */ }
  if (!Object.keys(saved).length) return "";
  const bytes = new TextEncoder().encode(JSON.stringify(saved));
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function forward() {
  const parts = location.pathname.split("/").filter(Boolean);
  const site = SITES[parts[0]];
  if (!site) {
    // Not one of the moved sites (404.html serves every missing page here).
    document.title = "Page not found";
    document.body.innerHTML = `<main style="font:17px/1.5 -apple-system,system-ui,sans-serif;max-width:32em;margin:3em auto;padding:0 1.2em">
      <h1 style="font-size:1.4em">Page not found</h1><p><a href="/">mikep63.github.io</a></p></main>`;
    return;
  }
  const rest = parts.slice(1).join("/");
  const page = rest === "index.html" ? "" : rest;
  const carried = pack(site.keys);
  const target = new URL(`${site.to}/${page}`);
  if (carried && carried.length <= LIMIT) target.searchParams.set("carry", carried);
  target.hash = location.hash;

  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (!standalone && carried.length <= LIMIT) { location.replace(target.href); return; }

  // On a home screen (or with too much to put in a link): say so first.
  document.title = `${site.name} has moved`;
  document.body.innerHTML = `
    <main style="font:17px/1.5 -apple-system,system-ui,sans-serif;max-width:32em;margin:3em auto;padding:0 1.2em">
      <h1 style="font-size:1.4em">${site.name} has a new address</h1>
      <p><a href="${site.to}/">${site.to.replace("https://", "")}</a></p>
      ${standalone ? `<p>This home-screen icon still points at the old address. Open the link below, then add it to
        your home screen again and remove this icon. Your saved data comes with you.</p>` : ""}
      ${carried.length > LIMIT ? `<p>There's too much saved here to carry in a link. <a id="save" href="#">Save it as a file</a>,
        then import it on the new site.</p>` : ""}
      <p><a href="${target.href}" style="font-weight:600">Continue to the new ${site.name} →</a></p>
    </main>`;
  document.getElementById("save")?.addEventListener("click", (e) => {
    e.preventDefault();
    const saved = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (site.keys.test(k)) saved[k] = localStorage.getItem(k);
    }
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(new Blob([JSON.stringify(saved, null, 2)], { type: "application/json" })),
      download: `${parts[0]}-saved.json`,
    });
    a.click();
  });
}

forward();
