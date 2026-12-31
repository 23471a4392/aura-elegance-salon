.PHONY: install dev api test lint typecheck build ci

install:
	npm ci

dev:
	npm run dev

api:
	npm run api

test:
	npm test

lint:
	npm run lint

typecheck:
	npx tsc --noEmit -p tsconfig.app.json

build:
	npm run build

ci: typecheck test build
