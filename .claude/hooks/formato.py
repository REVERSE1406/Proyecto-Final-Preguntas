"""Apply consistent JSON formatting to project files just edited by Claude."""
import json
import os
import sys
from pathlib import Path

event = json.load(sys.stdin)
root = Path(os.environ.get("CLAUDE_PROJECT_DIR", os.getcwd())).resolve()
target = Path(event.get("tool_input", {}).get("file_path", "")).resolve()
if target.is_relative_to(root) and target.suffix == ".json" and target.is_file():
    data = json.loads(target.read_text())
    formatted = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if target.read_text() != formatted:
        target.write_text(formatted)
