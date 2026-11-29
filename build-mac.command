#!/bin/bash
cd "$(dirname "$0")"
npm install && npm run dist:mac
echo "Done. Your Neon Drift.dmg is in the dist folder."
