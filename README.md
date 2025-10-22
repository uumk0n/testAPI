# Blockchain API

NestJS API для получения данных о блоках и транзакциях из EVM и Cosmos блокчейнов.

## Структура проекта

### Задание №1: Blockchain API
Реализация находится в корневой директории проекта.

**EVM API:**
- `GET /evm/block/:height` - Получить информацию о блоке по номеру
- `GET /evm/transactions/:hash` - Получить информацию о транзакции по хешу

**Cosmos API:**
- `GET /cosmos/block/:height` - Получить информацию о блоке по номеру
- `GET /cosmos/transactions/:hash` - Получить информацию о транзакции по хешу

### Задание №2: SQL запрос для транзакций
Реализация находится в директории `task2/`.

**Файлы:**
- `task2/transaction_query.sql` - SQL запрос для получения транзакций с полными блоками
- `task2/full_test_script.sql` - Полный тестовый скрипт с созданием таблиц, данными и запросами
- `task2/README.md` - Подробное описание задания и решения

**Playground для тестирования:** https://onecompiler.com/postgresql/42p2cvd2s

## Установка

```bash
npm install
```

## Запуск

```bash
npm run start:dev
```

Приложение будет доступно по адресу `http://localhost:3000`

## API Документация

Swagger документация доступна по адресу `http://localhost:3000/api`

## Сборка

```bash
npm run build
```

## Тестирование

```bash
npm run test
npm run test:e2e
```
