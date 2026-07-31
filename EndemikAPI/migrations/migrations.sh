#!/bin/sh
set -eu

SEEDS_DIR="/migrations/seeds"
cd "$SEEDS_DIR"

for jsonfile in *.json; do
  [ -f "$jsonfile" ] || {
    echo "Aucun fichier JSON trouvé"
    exit 1
  }

  collection="${jsonfile%.json}"

  echo "Import de $jsonfile dans $collection"

  mongoimport \
    --host mongodb:27017 \
    --db "$DB_NAME" \
    --collection "$collection" \
    --authenticationDatabase admin \
    --username "$DB_USERNAME" \
    --password "$DB_PASSWORD" \
    --jsonArray \
    --mode merge \
    --stopOnError \
    --file "$SEEDS_DIR/$jsonfile"
done

echo "Import terminé"