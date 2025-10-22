# Задание №2: SQL запрос для транзакций

## Описание задачи

Необходимо написать SQL запрос для получения транзакций с limit и сортировкой по block_height (убывание). 

**Требование**: Результат должен включать в себя все транзакции тех блоков, номера которых встречаются в списке при запросе `select * from test_txs order by block_height DESC limit $1`.

**Пример**: При `$1 = 10` в выборке будут транзакции блоков 3 и 2, но в выборку должны войти ВСЕ транзакции блока 2, а не только первые 10.

## Структура таблиц

```sql
-- Таблица блоков
create table if not exists test_blocks (
    height int8 primary key
);

-- Таблица транзакций
create table if not exists test_txs (
    hash varchar(64) primary key,
    block_height int8 not null,
    "from" varchar(64) not null,
    "to" varchar(64) not null,
    value varchar(64) not null,
    gas bigint not null,
    date date not null,
    foreign key (block_height) references test_blocks(height)
);
```

**Данные для тестирования:**
- Блоки: 1, 2, 3, 4
- Блок 3: 9 транзакций (hash1-hash9)
- Блок 2: 4 транзакции (hash10-hash13)  
- Блок 1: 4 транзакции (hash14-hash17)

## Решение

**Файлы:**
- `transaction_query.sql` - SQL запрос для получения транзакций с полными блоками
- `full_test_script.sql` - Полный тестовый скрипт с созданием таблиц, данными и запросами

### Основной запрос:
```sql
WITH limited_blocks AS (
    SELECT DISTINCT block_height
    FROM test_txs
    ORDER BY block_height DESC
    LIMIT $1
)
SELECT t.*
FROM test_txs t
INNER JOIN limited_blocks lb ON t.block_height = lb.block_height
ORDER BY t.block_height DESC, t.hash;
```

### Принцип работы:

1. **Шаг 1**: CTE `limited_blocks` получает уникальные `block_height` из первых N транзакций (отсортированных по убыванию)
2. **Шаг 2**: Основной запрос получает ВСЕ транзакции из найденных блоков через INNER JOIN
3. **Результат**: Получаем все транзакции блоков, которые попали в первоначальную выборку

### Оптимизация cost:

- Использование CTE для лучшего планирования запроса
- INNER JOIN вместо IN с подзапросом для повышения производительности
- Рекомендуется создать индекс на `block_height` для ускорения сортировки
- Детерминированная сортировка по `block_height DESC, hash`

### Альтернативный вариант:
```sql
SELECT *
FROM test_txs
WHERE block_height IN (
    SELECT DISTINCT block_height
    FROM test_txs
    ORDER BY block_height DESC
    LIMIT $1
)
ORDER BY block_height DESC, hash;
```

## Пример работы

При `$1 = 10`:

**Проблемный запрос** (`LIMIT 10`):
- Возвращает только первые 10 транзакций
- Блок 3: hash1-hash9 (9 транзакций)
- Блок 2: hash10 (1 транзакция)
- **Итого: 10 транзакций**

**Наш запрос**:
- Находит блоки: 3, 2 (первые 2 уникальных блока)
- Блок 3: hash1-hash9 (ВСЕ 9 транзакций)
- Блок 2: hash10-hash13 (ВСЕ 4 транзакции)
- **Итого: 13 транзакций**

## Тестирование

### Вариант 1: Полный тестовый скрипт
Используйте файл `full_test_script.sql` - он содержит:
- Создание таблиц
- Заполнение тестовыми данными
- Сравнение проблемного и нашего запроса
- Демонстрацию работы с разными значениями LIMIT

### Вариант 2: Playground
Для тестирования в playground: https://onecompiler.com/postgresql/42p2cvd2s

1. Скопируйте содержимое `full_test_script.sql`
2. Выполните весь скрипт
3. Изучите результаты сравнения запросов
