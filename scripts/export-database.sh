#!/bin/bash

# Hercules SFMS Database Export Script
# This script exports the database schema and optionally the data

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Hercules SFMS Database Export Tool${NC}"
echo "===================================="

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    echo -e "${RED}Error: DATABASE_URL environment variable is not set${NC}"
    echo "Please set it using: export DATABASE_URL=postgresql://user:pass@host:port/dbname"
    exit 1
fi

# Parse DATABASE_URL
if [[ $DATABASE_URL =~ postgresql://([^:]+):([^@]+)@([^:]+):([^/]+)/(.+) ]]; then
    DB_USER="${BASH_REMATCH[1]}"
    DB_PASS="${BASH_REMATCH[2]}"
    DB_HOST="${BASH_REMATCH[3]}"
    DB_PORT="${BASH_REMATCH[4]}"
    DB_NAME="${BASH_REMATCH[5]}"
else
    echo -e "${RED}Error: Invalid DATABASE_URL format${NC}"
    exit 1
fi

# Create export directory
EXPORT_DIR="database-export-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$EXPORT_DIR"

echo -e "${YELLOW}Exporting from database: $DB_NAME${NC}"

# Export schema only
echo -n "Exporting schema... "
PGPASSWORD=$DB_PASS pg_dump -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME \
    --schema-only \
    --no-owner \
    --no-privileges \
    --if-exists \
    --clean \
    > "$EXPORT_DIR/01-schema.sql"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}Done${NC}"
else
    echo -e "${RED}Failed${NC}"
    exit 1
fi

# Export essential data (configuration tables)
echo -n "Exporting configuration data... "
PGPASSWORD=$DB_PASS pg_dump -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME \
    --data-only \
    --no-owner \
    --no-privileges \
    --table=plcDataBlocks \
    --table=plcAddresses \
    --table=plcConnectionSettings \
    > "$EXPORT_DIR/02-config-data.sql"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}Done${NC}"
else
    echo -e "${RED}Failed${NC}"
fi

# Ask if user wants to export all data
echo -e "\n${YELLOW}Do you want to export all data? (y/N)${NC}"
read -r response
if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
    echo -n "Exporting all data... "
    PGPASSWORD=$DB_PASS pg_dump -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME \
        --data-only \
        --no-owner \
        --no-privileges \
        > "$EXPORT_DIR/03-all-data.sql"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}Done${NC}"
    else
        echo -e "${RED}Failed${NC}"
    fi
fi

# Create import script
cat > "$EXPORT_DIR/import.sh" << 'EOF'
#!/bin/bash

# Hercules SFMS Database Import Script

echo "Hercules SFMS Database Import"
echo "============================="

if [ -z "$DATABASE_URL" ]; then
    echo "Error: DATABASE_URL environment variable is not set"
    exit 1
fi

echo "This will import the database schema and data."
echo "WARNING: This will DROP and recreate all tables!"
echo "Make sure you have a backup before proceeding."
echo ""
echo "Continue? (y/N)"
read -r response
if [[ ! "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
    echo "Import cancelled."
    exit 0
fi

echo "Importing schema..."
psql $DATABASE_URL < 01-schema.sql

echo "Importing configuration data..."
psql $DATABASE_URL < 02-config-data.sql

if [ -f "03-all-data.sql" ]; then
    echo "Importing all data..."
    psql $DATABASE_URL < 03-all-data.sql
fi

echo "Import completed!"
EOF

chmod +x "$EXPORT_DIR/import.sh"

# Create README
cat > "$EXPORT_DIR/README.md" << EOF
# Hercules SFMS Database Export

Export created on: $(date)

## Files in this export:

- **01-schema.sql**: Database schema (tables, indexes, constraints)
- **02-config-data.sql**: Essential configuration data (PLC settings)
- **03-all-data.sql**: All data (if exported)
- **import.sh**: Script to import this data into a new database

## To import this data:

1. Set your DATABASE_URL environment variable:
   \`\`\`bash
   export DATABASE_URL=postgresql://user:pass@host:port/dbname
   \`\`\`

2. Run the import script:
   \`\`\`bash
   ./import.sh
   \`\`\`

## Manual import:

If you prefer to import manually:

\`\`\`bash
# Import schema first
psql \$DATABASE_URL < 01-schema.sql

# Import configuration data
psql \$DATABASE_URL < 02-config-data.sql

# Import all data (if available)
psql \$DATABASE_URL < 03-all-data.sql
\`\`\`

**Warning**: The schema import will DROP existing tables!
EOF

echo -e "\n${GREEN}Export completed successfully!${NC}"
echo -e "Files exported to: ${YELLOW}$EXPORT_DIR${NC}"
echo -e "\nTo create a compressed archive:"
echo -e "  ${YELLOW}tar -czf hercules-db-export.tar.gz $EXPORT_DIR${NC}"