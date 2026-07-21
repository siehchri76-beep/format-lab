# FormatLab (SHPG)

Synthetisches Audience-Sparring für Formatideen: KI-Personas und simulierte Peer-Groups
testen Formatideen – transparent als LLM-Simulation ohne empirische Datengrundlage,
keine Marktforschung.

## Start

```bash
cd ~/Documents/format-lab
npm run dev        # läuft auf http://localhost:3020
```

## API-Key (für echte Simulationen)

Ohne Key läuft die App im Demo-Modus mit gekennzeichneten Beispiel-Ergebnissen.

```bash
cp .env.local.example .env.local
# ANTHROPIC_API_KEY=sk-ant-... eintragen (console.anthropic.com), Server neu starten
```

## Daten

Alles lokal in `data/db.json` (Formate, Personas, Test-Reports). Kein Server, keine Cloud.
