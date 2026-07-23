#!/bin/sh
cd /migrations/seeds || exit 1
ls -1 *.json | while read jsonfile; do mongoimport -h mongodb:27017  -d $DB_NAME --authenticationDatabase admin -u $DB_USERNAME -p $DB_PASSWORD --jsonArray --mode merge --file /migrations/seeds/$jsonfile --type json;
done