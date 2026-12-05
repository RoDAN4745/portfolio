"""Local preview server for this site.

Works like `python -m http.server`, but tells the browser never to keep a copy
of any file, so a normal refresh always shows your latest changes, including
images and videos you swap out under the same name.

usage: python serve.py [port]   (default port 5178)
"""
import http.server
import sys


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    # Windows doesn't always know these types; browsers want them for images and video
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.webp': 'image/webp', '.mp4': 'video/mp4', '.js': 'text/javascript'}

    def send_head(self):
        # always send the file itself, never "not modified, use your old copy"
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5178
    print(f'Serving on http://localhost:{port}')
    http.server.ThreadingHTTPServer(('', port), NoCacheHandler).serve_forever()
