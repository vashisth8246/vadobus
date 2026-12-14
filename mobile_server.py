"""Serve VadoBus on the local Wi-Fi so it can be opened on a phone."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import socket


PROJECT_DIR = Path(__file__).resolve().parent
PORT = 8080


def get_lan_ip() -> str:
    """Find the IPv4 address used for the computer's default network route."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
        # UDP connect selects a local interface; it does not send a packet.
        probe.connect(("192.0.2.1", 80))
        return probe.getsockname()[0]


class VadoBusHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PROJECT_DIR), **kwargs)


def main() -> None:
    try:
        lan_ip = get_lan_ip()
        server = ThreadingHTTPServer((lan_ip, PORT), VadoBusHandler)
    except OSError as exc:
        raise SystemExit(
            "Could not start VadoBus on the network. Connect this computer to Wi-Fi "
            f"and try again. Details: {exc}"
        ) from exc

    print("VadoBus is running on this computer.")
    print(f"Open on your phone (same Wi-Fi): http://{lan_ip}:{PORT}")
    print("Keep this window open while using the app. Press Ctrl+C to stop.")
    print("If Windows Firewall asks, allow Python on Private networks only.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nVadoBus server stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
