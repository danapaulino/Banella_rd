.PHONY: install demo dev test lint build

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
