#!/bin/bash
echo "🔹 Installing forms, i18n & isolation..."

# Forms + validation
npm install react-hook-form @hookform/resolvers zod

# Internationalization
npm install next-intl

# Create i18n folders
mkdir -p messages
mkdir -p app/[locale]

# Sample messages
cat <<EOF > messages/en.json
{
  "chat": {
    "send": "Send message"
  }
}
EOF

# ESLint boundaries
cat <<EOF > .eslintrc.json
{
  "extends": ["next/core-web-vitals"],
  "rules": {
    "no-restricted-imports": [
      "error",
      {
        "patterns": [
          {
            "group": ["../features/*"],
            "message": "Cross-feature imports are not allowed"
          }
        ]
      }
    ]
  }
}
EOF

echo "✅ Forms, i18n & isolation ready"
