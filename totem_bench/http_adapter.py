"""Configurable Context HTTP transport template; not a real Totem integration.

The operator must implement/confirm the endpoint contract and identify the real
product. This template has only been verified against a local mock endpoint.
It never builds an answer with the reference interpreter or reads private gold.

Configure TOTEM_CONTEXT_ENDPOINT and optional TOTEM_CONTEXT_TOKEN through the
campaign's explicit environment_keys allowlist. Stdout follows campaign's
context_with_telemetry_v1 envelope. Logs/errors omit response bodies and tokens.
"""
from __future__ import annotations

import argparse
import ipaddress
import json
import math
import os
from pathlib import Path
import sys
import urllib.error
import urllib.parse
import urllib.request

if __package__ in (None, ""):
    # Support the documented absolute-script stdio command from a temporary cwd.
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))


MAX_BYTES = 2_000_000


class TransportError(ValueError):
    pass


def _strict_json(text):
    def pairs(items):
        result = {}
        for key, value in items:
            if key in result:
                raise ValueError("Duplicate JSON key")
            result[key] = value
        return result
    def constant(value):
        raise ValueError("Non-finite JSON value")
    return json.loads(text, object_pairs_hook=pairs, parse_constant=constant)


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise TransportError("Redirects are not allowed for Context transport")


def _validate_endpoint(endpoint, allow_local_http=False):
    try:
        parsed = urllib.parse.urlsplit(endpoint)
        port = parsed.port
    except ValueError as exc:
        raise TransportError("Invalid endpoint") from exc
    if not parsed.hostname or parsed.username or parsed.password or parsed.fragment or parsed.query:
        raise TransportError("Endpoint must have a host and must not contain credentials, query, or fragment")
    if parsed.scheme == "https":
        return
    local = False
    try:
        local = ipaddress.ip_address(parsed.hostname).is_loopback
    except ValueError:
        pass
    if not (allow_local_http and parsed.scheme == "http" and local):
        raise TransportError("HTTPS required; explicit local mock mode permits only a loopback IP")


def call_endpoint(world, endpoint, *, token=None, timeout=30, allow_local_http=False):
    _validate_endpoint(endpoint, allow_local_http)
    if not isinstance(world, dict) or {"recipe", "gold", "environment", "manifest"} & set(world):
        raise TransportError("Only a public world may be transmitted")
    if not isinstance(world.get("task_id"), str) or not isinstance(world.get("records"), list):
        raise TransportError("Public world requires task_id and records")
    if world.get("scenario") == "expense":
        from totem_bench.domains.expense_fixtures import _public_schema_errors
    elif "scenario" not in world:
        from totem_bench.generator import _public_schema_errors
    else:
        raise TransportError("Unsupported public scenario")
    if _public_schema_errors(world):
        raise TransportError("Input violates the closed public-world schema")
    if isinstance(timeout, bool) or not isinstance(timeout, (int, float)) or not math.isfinite(timeout) or timeout <= 0:
        raise TransportError("Timeout must be positive and finite")
    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if token:
        if not isinstance(token, str) or any(ch in token for ch in "\r\n"):
            raise TransportError("Invalid authorization token")
        headers["Authorization"] = "Bearer " + token
    payload = json.dumps(world, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode("utf-8")
    if len(payload) > MAX_BYTES:
        raise TransportError("Input exceeds the transport size limit")
    request = urllib.request.Request(endpoint, data=payload, headers=headers, method="POST")
    opener = urllib.request.build_opener(_NoRedirect())
    try:
        with opener.open(request, timeout=timeout) as response:
            body = response.read(MAX_BYTES + 1)
    except urllib.error.HTTPError as exc:
        raise TransportError(f"Endpoint returned HTTP {exc.code}") from None
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise TransportError("Endpoint call failed or timed out") from None
    if len(body) > MAX_BYTES:
        raise TransportError("Response exceeds the transport size limit")
    try:
        result = _strict_json(body.decode("utf-8"))
    except (UnicodeError, ValueError):
        raise TransportError("Endpoint did not return strict JSON") from None
    if not isinstance(result, dict) or set(result) != {"context", "telemetry"}:
        raise TransportError("Endpoint must return exactly context and telemetry")
    if not isinstance(result["context"], dict) or not isinstance(result["telemetry"], dict):
        raise TransportError("Context and telemetry must be JSON objects")
    allowed = {"input_tokens", "output_tokens", "model_calls", "retrieval_calls", "cost_usd", "request_id"}
    if set(result["telemetry"]) - allowed:
        raise TransportError("Unexpected telemetry field")
    for key, value in result["telemetry"].items():
        if value is None:
            continue
        if key == "request_id":
            if not isinstance(value, str) or not value.strip() or len(value) > 512:
                raise TransportError("Invalid request ID")
        elif key == "cost_usd":
            if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or value < 0:
                raise TransportError("Invalid reported cost")
        elif type(value) is not int or value < 0:
            raise TransportError("Invalid reported usage")
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timeout", type=float, default=30)
    parser.add_argument("--allow-local-mock-http", action="store_true")
    args = parser.parse_args(argv)
    try:
        raw = sys.stdin.buffer.read(MAX_BYTES + 1)
        if len(raw) > MAX_BYTES:
            raise TransportError("Input exceeds the transport size limit")
        world = _strict_json(raw.decode("utf-8"))
        endpoint = os.environ.get("TOTEM_CONTEXT_ENDPOINT")
        if not endpoint:
            raise TransportError("TOTEM_CONTEXT_ENDPOINT is required; no real endpoint is configured by this package")
        result = call_endpoint(world, endpoint, token=os.environ.get("TOTEM_CONTEXT_TOKEN"),
                               timeout=args.timeout, allow_local_http=args.allow_local_mock_http)
    except (ValueError, UnicodeError) as exc:
        # Never print server bodies, URLs, request data, or credentials on error.
        print(str(exc) if isinstance(exc, TransportError) else "Invalid transport input", file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, allow_nan=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
