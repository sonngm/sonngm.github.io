// Blog posts: open the contents list on wide screens and mark the section being read.
(() => {
  const toc = document.querySelector(".toc details");
  if (!toc) return;
  const wide = matchMedia("(min-width: 1024px)");
  const sync = () => { toc.open = wide.matches; };
  sync(); wide.addEventListener("change", sync);
  const links = [...toc.querySelectorAll("a[href^='#']")];
  const heads = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const mark = () => {
    let cur = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top < 140) cur = h;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = heads[heads.length - 1];
    for (const a of links) a.hash === "#" + cur.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  };
  addEventListener("scroll", mark, { passive: true }); mark();
  links.forEach(a => a.addEventListener("click", () => { if (!wide.matches) toc.open = false; }));
})();
