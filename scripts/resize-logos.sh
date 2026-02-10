#!/bin/bash

# Logo Resize Script
# Source: ikarus.png and invicta.png (900x300 - 3:1 ratio)
# Generates all required sizes for the website
# Uses -Z to maintain aspect ratio (fits within bounding box)

LOGOS_DIR="../public/logos"
cd "$(dirname "$0")"

# Check if source files exist
if [ ! -f "$LOGOS_DIR/ikarus.png" ] || [ ! -f "$LOGOS_DIR/invicta.png" ]; then
    echo "Error: Please place ikarus.png and invicta.png in public/logos/ first"
    exit 1
fi

echo "Resizing logos (preserving 3:1 aspect ratio)..."

# IKARUS variants - using -Z to fit within max dimension while preserving ratio
sips -Z 150 "$LOGOS_DIR/ikarus.png" --out "$LOGOS_DIR/ikarus-nav.png"
sips -Z 900 "$LOGOS_DIR/ikarus.png" --out "$LOGOS_DIR/ikarus-hero.png"
sips -Z 200 "$LOGOS_DIR/ikarus.png" --out "$LOGOS_DIR/ikarus-card.png"

# INVICTA variants
sips -Z 150 "$LOGOS_DIR/invicta.png" --out "$LOGOS_DIR/invicta-nav.png"
sips -Z 900 "$LOGOS_DIR/invicta.png" --out "$LOGOS_DIR/invicta-hero.png"
sips -Z 200 "$LOGOS_DIR/invicta.png" --out "$LOGOS_DIR/invicta-card.png"

echo "Done! Generated files:"
ls -la "$LOGOS_DIR"/*.png
