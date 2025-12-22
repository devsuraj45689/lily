#!/bin/bash
echo "🔹 Setting up core foundation..."

# TypeScript strict mode
npm install -D typescript @types/node

# ESLint + boundaries
npm install -D eslint eslint-config-next eslint-plugin-import

# Env handling
npm install zod

# Create base folders
mkdir -p {features,entities,shared,store,types,styles}

# Shared structure
mkdir -p shared/{ui,hooks,lib,services,config,utils,theme}

# Feature & entity placeholders
mkdir -p features/{auth,chat}
mkdir -p entities/{user,message}

# Add path alias
cat <<EOF > tsconfig.paths.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["*"]
    }
  }
}
EOF

echo "✅ Core foundation ready"
