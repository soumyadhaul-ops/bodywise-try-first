import http.server
import os
import socketserver
import urllib.parse

PORT = 4173
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))


class BodywiseHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def translate_path(self, path):
        parsed = urllib.parse.urlparse(path).path
        if parsed in ("/", "/index.html"):
            return os.path.join(ROOT_DIR, "local.html")
        if parsed.startswith("/images/"):
            rel = parsed.lstrip("/").replace("/", os.sep)
            public_candidate = os.path.join(ROOT_DIR, "public", rel)
            if os.path.exists(public_candidate):
                return public_candidate
        return super().translate_path(path)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", PORT), BodywiseHandler) as httpd:
        print(f"BODYWISE TRY FIRST running at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
