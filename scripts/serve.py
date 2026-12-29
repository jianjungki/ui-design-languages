#!/usr/bin/env python3
"""Serve the zero-build field guide locally from the repository root."""

import argparse
import http.server
import os
from pathlib import Path
import webbrowser


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        print("%s - %s" % (self.address_string(), format % args))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()
    root = Path(__file__).resolve().parent.parent
    os.chdir(root)
    address = f"http://127.0.0.1:{args.port}/site/"
    with http.server.ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print(f"Interface Field Guide: {address}\nPress Ctrl+C to stop.")
        if not args.no_open:
            try:
                webbrowser.open(address)
            except webbrowser.Error:
                pass
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
