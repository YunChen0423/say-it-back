"""Read an explicit allowlist from the project's private .env; never execute it."""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read_api_key():
    configured = os.environ.get('DEEPSEEK_API_KEY', '').strip()
    if configured:
        return configured
    env = ROOT / '.env'
    if not env.is_file():
        return ''
    for raw in env.read_text(encoding='utf-8-sig').splitlines():
        line = raw.strip()
        if line.startswith('export '):
            line = line[7:].strip()
        name, sep, value = line.partition('=')
        if sep and name.strip() == 'DEEPSEEK_API_KEY':
            value = value.strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in ('"', "'"):
                value = value[1:-1]
            return value.strip()
    return ''
