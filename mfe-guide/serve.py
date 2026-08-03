import http.server
import os
import socketserver

PORT = int(os.environ.get("PORT", "3003"))
PREFIX = os.environ.get("PREFIX", "/mfe-guide")


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path == PREFIX:
            path = "/"
        elif PREFIX and path.startswith(PREFIX + "/"):
            path = path[len(PREFIX):]
        return super().translate_path(path)

    def log_message(self, format, *args):
        if len(args) > 1 and args[1].isdigit() and int(args[1]) < 400:
            return
        super().log_message(format, *args)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()


with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()
