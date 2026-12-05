"""Local preview server for this site.

Works like `python -m http.server`, but tells the browser never to keep a copy
of any file, so a normal refresh always shows your latest changes, including
images and videos you swap out under the same name.

Like GitHub Pages, it serves /work/sp3nd from work/sp3nd.html, and 404.html
for any address that has no file, so clean addresses work here too.

usage: python serve.py [port]   (default port 5178)
"""
import http.server
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    # Windows doesn't always know these types; browsers want them for images and video
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.webp': 'image/webp', '.mp4': 'video/mp4', '.js': 'text/javascript'}

    def send_head(self):
        # always send the file itself, never "not modified, use your old copy"
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        # /work/sp3nd -> work/sp3nd.html, as GitHub Pages does
        local = self.translate_path(self.path)
        if not os.path.exists(local) and os.path.isfile(local + '.html'):
            self.path = self.path.split('?')[0].split('#')[0] + '.html'
        return super().send_head()

    def send_error(self, code, message=None, explain=None):
        # missing address: send 404.html (the site itself then shows the homepage)
        page = os.path.join(ROOT, '404.html')
        if code != 404 or not os.path.isfile(page):
            return super().send_error(code, message, explain)
        body = open(page, 'rb').read()
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5178
    print(f'Serving on http://localhost:{port}')
    os.chdir(ROOT)
    http.server.ThreadingHTTPServer(('', port), NoCacheHandler).serve_forever()
