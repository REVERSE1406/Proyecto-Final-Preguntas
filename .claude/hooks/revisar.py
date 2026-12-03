"""Check specification traceability and basic deployment guardrails."""
import base64
import json
import re
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
errors = []
prd = (root / "docs/prd/PRD.md").read_text()
known = set(re.findall(r"\*\*(R\d+\.\d+)\*\*", prd))
for spec in sorted((root / "docs/specs").glob("[0-9][0-9]-*.md")):
    text = spec.read_text()
    for rule in set(re.findall(r"\bR\d+\.\d+\b", text)) - known:
        errors.append(f"{spec.name}: regla desconocida {rule}")
    if "## Pantallas" in text and not any((spec.parent / spec.stem / "wireframes").glob("*")):
        errors.append(f"{spec.name}: falta el wireframe")
    if not all(word in text.upper() for word in ("DADO", "CUANDO", "ENTONCES")):
        errors.append(f"{spec.name}: falta un criterio de aceptación")

tracked = subprocess.run(["git", "ls-files", "-z"], cwd=root, capture_output=True, text=True).stdout.split("\0")
if any(Path(name).name == ".env.local" for name in tracked):
    errors.append("Git incluye un entorno local")
for path in (root / "dist").rglob("*"):
    if not path.is_file() or path.suffix not in {".js", ".html", ".json", ".css", ".map"}:
        continue
    text = path.read_text()
    if re.search(r"sb_secret_[A-Za-z0-9_-]{10,}", text):
        errors.append(f"{path.name}: contiene una clave secreta")
    for payload in re.findall(r"eyJ[\w-]+\.([\w-]+)\.[\w-]+", text):
        try:
            claims = json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4)))
        except (ValueError, UnicodeError):
            continue
        if isinstance(claims, dict) and claims.get("role") == "service_role":
            errors.append(f"{path.name}: contiene un token privilegiado")
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(2)
print("Revisión estática completada: trazabilidad, wireframes y publicación de claves.")
