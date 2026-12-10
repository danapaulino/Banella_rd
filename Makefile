.PHONY: install demo dev test lint build migrate seed seed-local

install:
	npm install
	npm --prefix frontend install
	uv --directory backend sync

demo:
	npm run demo

dev:
	npm run dev

test:
	npm run test

lint:
	npm run lint

build:
	npm run build

migrate:
	uv --directory backend run alembic upgrade head

seed:
	uv --directory backend run python -m app.seed

seed-local:
	uv --directory backend run python -m app.seed --local
