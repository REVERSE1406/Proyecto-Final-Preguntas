#!/usr/bin/env python3
"""Provisiona la cuenta de coordinación y genera la configuración pública."""
import base64
import getpass
import json
import os
import re
import secrets
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
EMAIL = "admin@interact2hack.ec"


def key_role(key):
    try:
        payload = key.split(".")[1]
        return json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4))).get("role")
    except (ValueError, IndexError, UnicodeError, AttributeError):
        return None


def signup():
    url = input("Project URL (https://….supabase.co): ").strip().rstrip("/")
    if not re.fullmatch(r"https://[a-z0-9-]+\.supabase\.co", url):
        sys.exit("Revisa la URL del proyecto.")
    public = input("Publishable key (o anon pública): ").strip()
    if not (public.startswith("sb_publishable_") or key_role(public) == "anon"):
        sys.exit("Se necesita una publishable key o una anon pública.")
    secret = getpass.getpass("Secret key o service_role (entrada oculta): ").strip()
    if not (secret.startswith("sb_secret_") or key_role(secret) == "service_role"):
        sys.exit("Revisa la clave de servidor.")
    headers = {"apikey": secret, "Content-Type": "application/json"}
    if not secret.startswith("sb_secret_"):
        headers["Authorization"] = "Bearer " + secret
    def api(path, data=None):
        req = Request(url + path, data=json.dumps(data).encode() if data is not None else None, headers=headers)
        try:
            with urlopen(req, timeout=20) as res:
                return json.load(res)
        except HTTPError as exc:
            sys.exit(f"Supabase devolvió HTTP {exc.code}. Revisa el proyecto, la migración y la clave de servidor.")
        except URLError:
            sys.exit("No se pudo conectar a Supabase.")
    # Permite reintentar tras un fallo sin cambiar una contraseña existente.
    users = api("/rest/v1/staff_profiles?select=role,email&email=eq.admin%40interact2hack.ec")
    if users and users[0]["role"] != "admin":
        sys.exit("Ese correo pertenece a otro rol. Revisa la cuenta en Authentication.")
    if not users:
        password = secrets.token_urlsafe(18) + "aA4!"
        api("/auth/v1/admin/users", {"email": EMAIL, "password": password, "email_confirm": True,
            "app_metadata": {"staff_role": "admin", "staff_name": "Coordinación", "must_change": False}})
        print(f"Guarda el acceso privado. Usuario: {EMAIL}\nClave fija: {password}")
    else:
        print(f"Cuenta existente: {EMAIL}. Su clave se conserva.")
    config = {"url": url, "publishableKey": public}
    target = ROOT / "dist/config.js"
    tmp = target.with_suffix(".tmp")
    tmp.write_text("window.STAFF_SUPABASE = " + json.dumps(config, indent=2) + ";\n")
    os.replace(tmp, target)
    print("dist/config.js preparado. Publica nuevamente dist/ para activar este proyecto.")


if __name__ == "__main__":
    signup()
