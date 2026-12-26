# Atalhos na raiz do repo. Uso: make help
.DEFAULT_GOAL := help

BASE_URL ?= http://localhost:3000
COMPOSE_DEV := docker compose $(if $(wildcard .docker/.env),--env-file .docker/.env,) -f .docker/docker-compose.dev.yaml

.PHONY: help install dev test lint build preview health env-example docker-dev docker-dev-down ci e2e

help: ## Lista alvos disponíveis
	@grep -E '^[a-zA-Z0-9_-]+:.*##' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'

install: ## npm ci
	npm ci

dev: ## Next dev (porta 3000)
	npm run dev

test: ## Vitest
	npm test

lint: ## ESLint
	npm run lint

build: ## Build estático em out/ (com a URL de produção)
	NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br npm run build

preview: ## Build + servidor estático local (porta 4010)
	$(MAKE) build
	npx serve out -l 4010

health: ## curl da página (BASE_URL)
	curl -sS -o /dev/null -w "%{http_code}\n" "$(BASE_URL)/pt"

env-example: ## Cria .docker/.env a partir do exemplo se ainda não existir
	cp -n .docker/.env.example .docker/.env && echo "Criado .docker/.env." || echo ".docker/.env já existe."

docker-dev: ## Compose dev (Next 3000, hot reload)
	$(COMPOSE_DEV) up --build

docker-dev-down: ## Para containers dev
	$(COMPOSE_DEV) down

ci: lint test build ## Sequência igual ao pipeline (sem deploy)

e2e: build ## E2E com Playwright (Chromium) contra out/; na 1a vez: npx playwright install chromium
	npm run test:e2e
