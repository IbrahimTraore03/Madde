"""Local development server for the Aqtier site.

Same as `python -m http.server`, but tells the browser never to cache
anything. Without this, edits to style.css or the JS files keep showing
the old version until you force-reload.

Not used in production — Loopia serves the files directly.
"""

import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8931
    directory = sys.argv[2] if len(sys.argv) > 2 else "."
    handler = partial(NoCacheHandler, directory=directory)
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        print(f"Serving {directory} on http://localhost:{port} (caching disabled)")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
