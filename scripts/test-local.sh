#!/bin/bash
# Test a template locally by replacing placeholders and running dev servers
#
# Usage:
#   ./scripts/test-local.sh <template-name> [project-name]
#
# Examples:
#   ./scripts/test-local.sh turborepo-nextjs-nestjs-postgresql-prisma
#   ./scripts/test-local.sh turborepo-react-express-mongodb-mongoose my-cool-app

set -e

TEMPLATE=${1:-turborepo-nextjs-nestjs-postgresql-prisma}
PROJECT_NAME=${2:-test-app}
TEMPLATE_DIR="$(pwd)/templates/$TEMPLATE"
OUTPUT_DIR="/tmp/create-fs-app-test/$PROJECT_NAME"

# Validate template exists
if [ ! -d "$TEMPLATE_DIR" ]; then
  echo "Error: Template '$TEMPLATE' not found in templates/"
  echo ""
  echo "Available templates:"
  ls templates/
  exit 1
fi

echo ""
echo "Template : $TEMPLATE"
echo "Project  : $PROJECT_NAME"
echo "Output   : $OUTPUT_DIR"
echo ""

# Clean previous test run
rm -rf "$OUTPUT_DIR"
mkdir -p "$OUTPUT_DIR"

# Copy template
cp -r "$TEMPLATE_DIR/." "$OUTPUT_DIR/"

# Replace {{PROJECT_NAME}} in all text files
echo "Replacing placeholders..."
find "$OUTPUT_DIR" -type f \( \
  -name "*.ts"   -o -name "*.tsx" -o -name "*.js"  -o -name "*.jsx" \
  -o -name "*.json" -o -name "*.md"  -o -name "*.yml" -o -name "*.yaml" \
  -o -name "*.env"  -o -name "*.example" -o -name "*.css" -o -name "*.html" \
  -o -name "Dockerfile" -o -name ".prettierrc" -o -name ".eslintrc*" \
\) | while read -r file; do
  sed -i '' "s/{{PROJECT_NAME}}/$PROJECT_NAME/g" "$file" 2>/dev/null || true
done

# Copy .env files
[ -f "$OUTPUT_DIR/apps/backend/.env.example" ] && \
  cp "$OUTPUT_DIR/apps/backend/.env.example" "$OUTPUT_DIR/apps/backend/.env"
[ -f "$OUTPUT_DIR/apps/frontend/.env.local.example" ] && \
  cp "$OUTPUT_DIR/apps/frontend/.env.local.example" "$OUTPUT_DIR/apps/frontend/.env.local"

echo ""
echo "Done! Run:"
echo ""
echo "  cd $OUTPUT_DIR"
echo "  npm install"
echo "  docker-compose up -d  # start database"
echo "  npm run dev"
echo ""
