"""Local preview server for this site, without installing Ruby/Jekyll.

Usage (from the repo folder):
    python _preview.py            # then open http://localhost:4000
    python _preview.py 8080       # use a different port

Pages are rendered fresh on every request, so just save a file and refresh.
Supports the small subset of Jekyll this site uses: front matter, layouts,
{% include %}, {{ content }}, {{ page.xxx }}, and simple if/else/endif.
It's an approximation -- GitHub Pages' real Jekyll build is what goes live.
"""
import http.server
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
FRONT_MATTER = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.S)


def parse_front_matter(text):
    m = FRONT_MATTER.match(text)
    if not m:
        return None, text
    data = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            data[key.strip()] = val.strip().strip("\"'")
    return data, text[m.end():]


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


def render_liquid(text, page, content=""):
    # {% include file %}
    text = re.sub(r"\{%-?\s*include\s+(\S+)\s*-?%\}",
                  lambda m: render_liquid(read("_includes", m.group(1)), page, content), text)

    # {% if page.x == "y" %} ... {% else %} ... {% endif %}  (not nested)
    def do_if(m):
        var, expected, body = m.group(1), m.group(2), m.group(3)
        yes, no = _split_else(body)
        return yes if str(lookup(var, page)) == expected else no

    text = re.sub(r"\{%-?\s*if\s+([\w.]+)\s*==\s*[\"']([^\"']*)[\"']\s*-?%\}(.*?)\{%-?\s*endif\s*-?%\}",
                  do_if, text, flags=re.S)

    # {{ content }} and {{ page.x }}
    text = re.sub(r"\{\{-?\s*content\s*-?\}\}", lambda m: content, text)
    text = re.sub(r"\{\{-?\s*(page\.\w+)\s*-?\}\}", lambda m: str(lookup(m.group(1), page)), text)
    return text


def _split_else(body):
    parts = re.split(r"\{%-?\s*else\s*-?%\}", body, maxsplit=1)
    return (parts[0], parts[1] if len(parts) > 1 else "")


def lookup(var, page):
    if var.startswith("page."):
        return page.get(var[5:], "")
    return ""


def render_page(path):
    raw = read(path)
    page, body = parse_front_matter(raw)
    if page is None:  # no front matter -> Jekyll copies it unchanged
        return raw
    body = render_liquid(body, page)
    layout = page.get("layout")
    while layout:
        lay_page, lay_body = parse_front_matter(read("_layouts", layout + ".html"))
        body = render_liquid(lay_body, page, body)
        layout = (lay_page or {}).get("layout")
    return body


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        url_path = self.path.split("?", 1)[0].split("#", 1)[0]
        rel = url_path.lstrip("/")
        if rel == "" or rel.endswith("/"):
            rel += "index.html"
        # Hide Jekyll-private files (_layouts, _site, _preview.py, ...)
        if any(p.startswith("_") for p in rel.split("/")):
            self.send_error(404)
            return
        if rel.endswith(".html") and os.path.isfile(os.path.join(ROOT, rel)):
            try:
                html = render_page(rel).encode("utf-8")
            except Exception as e:  # show the error in the browser instead of crashing
                html = f"<pre>Preview error rendering {rel}:\n{e!r}</pre>".encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(html)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(html)
            return
        super().do_GET()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4000
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"Previewing site at http://localhost:{port}  (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
