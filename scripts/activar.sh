#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v supabase >/dev/null || { echo 'Instala la CLI de Supabase antes de continuar. En Mac: brew install supabase/tap/supabase'; exit 1; }
command -v python3 >/dev/null || { echo 'Se necesita Python 3.'; exit 1; }
read -r -p 'Referencia del proyecto nuevo de Supabase: ' ref
[[ "$ref" =~ ^[a-z0-9]+$ ]] || { echo 'Referencia inválida.'; exit 1; }
supabase login
supabase link --project-ref "$ref"
supabase db push
supabase functions deploy staff-access --project-ref "$ref" --use-api
python3 scripts/conectar-supabase.py

