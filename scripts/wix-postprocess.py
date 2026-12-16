import re
"""Make a Next static export work on Wix hosting, which serves exact file paths only.
Writes each folder/index.html also as folder.html, points internal links at the .html files,
and adds a click handler so in-app navigation loads those files directly."""
import os, re, sys
root = sys.argv[1]
SCRIPT = ('<script>(function(){function m(h){try{var u=new URL(h,location.href);if(u.origin!==location.origin)return null;'
  'var p=u.pathname;if(p==="/")return "/"+u.search+u.hash;if(/\\.html$/i.test(p))return p+u.search+u.hash;'
  'if(/\\.[a-z0-9]+$/i.test(p))return null;p=p.replace(/\\/+$/,"");if(p.slice(-6)==="/index")p=p.slice(0,-6);'
  'return p+".html"+u.search+u.hash}catch(e){return null}}document.addEventListener("click",function(e){'
  'if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;'
  'var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target==="_blank")return;'
  'var raw=a.getAttribute("href")||"";if(raw.charAt(0)==="#")return;var t=m(raw);if(!t)return;'
  'var cur=location.pathname+location.search;var tu=new URL(t,location.href);if(tu.pathname+tu.search===cur&&tu.hash)return;'
  'e.preventDefault();e.stopImmediatePropagation();location.href=t},true)})();</script>')
def fix(s):
    s = re.sub(r'href="(/(?!_next/)[a-z0-9\-/]*[a-z0-9])/(#[^"]*)?"', lambda m: f'href="{m[1]}.html{m[2] or ""}"', s, flags=re.I)
    return re.sub(r'(https://www\.malakchiropractic\.com\.au)(/[a-z0-9\-/]*[a-z0-9])/(?=["<#])', r'\1\2.html', s, flags=re.I)
for d, _, fs in os.walk(root):
    for f in fs:
        p = os.path.join(d, f)
        if f.endswith(".html"):
            s = fix(open(p, encoding="utf-8").read())
            if "location.href=t" not in s: s = s.replace("</head>", SCRIPT + "</head>", 1)
            open(p, "w", encoding="utf-8").write(s)
            if f == "index.html" and d != root:
                flat = d + ".html"
                if not os.path.exists(flat): open(flat, "w", encoding="utf-8").write(s)
        elif f == "sitemap.xml":
            x = re.sub(r"(<loc>https?://[^<]+?/[^/<.]+)</loc>", r"\1.html</loc>", fix(open(p).read()))
            open(p, "w").write(x)
