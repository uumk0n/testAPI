-- Полный SQL скрипт для тестирования задания №2
-- Создание таблиц, заполнение данными и выполнение запроса

-- Создание таблиц
create table if not exists test_blocks (
    height int8 primary key
);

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

-- Очистка таблиц
truncate test_blocks cascade;
truncate test_txs cascade;

-- Заполнение данными
insert into test_blocks values 
    (1), (2), (3), (4);

insert into test_txs values
    ('hash1', 3, 'lupa', 'pupa', '1000', 43000, '2024-08-10'),
    ('hash2', 3, 'lupa', 'pupa', '2000', 34020, '2024-08-10'),
    ('hash3', 3, 'lupa', 'pupa', '3000', 640000, '2024-08-12'),
    ('hash4', 3, 'lupa', 'pupa', '4000', 650000, '2024-08-12'),
    ('hash5', 3, 'lupa', 'pupa', '5000', 50060, '2024-08-10'),
    ('hash6', 3, 'lupa', 'pupa', '1000', 95000, '2024-08-12'),
    ('hash7', 3, 'lupa', 'pupa', '2000', 10900, '2024-08-11'),
    ('hash8', 3, 'lupa', 'pupa', '3000', 20300, '2024-08-11'),
    ('hash9', 3, 'lupa', 'pupa', '4000', 45000, '2024-08-11'),
    ('hash10', 2, 'lupa', 'pupa', '4000', 75600, '2024-08-05'),
    ('hash11', 2, 'lupa', 'pupa', '1000', 86500, '2024-08-07'),
    ('hash12', 2, 'lupa', 'pupa', '1000', 32400, '2024-08-07'),
    ('hash13', 2, 'lupa', 'pupa', '1000', 100200, '2024-08-05'),
    ('hash14', 1, 'lupa', 'pupa', '2000', 32000, '2024-08-01'),
    ('hash15', 1, 'lupa', 'pupa', '3000', 50000, '2024-08-01'),
    ('hash16', 1, 'lupa', 'pupa', '1000', 43500, '2024-08-01'),
    ('hash17', 1, 'lupa', 'pupa', '1000', 78000, '2024-08-02');

-- Проверка данных
select 'Блоки:' as info;
select * from test_blocks order by height;

select 'Все транзакции:' as info;
select * from test_txs order by block_height desc;

-- Проблемный запрос (только первые 10 транзакций)
select 'Проблемный запрос (LIMIT 10):' as info;
select * from test_txs order by block_height desc limit 10;

-- Наш оптимизированный запрос
-- При $1 = 10 получаем все транзакции из блоков 3 и 2
select 'Наш запрос (все транзакции из найденных блоков):' as info;
WITH limited_blocks AS (
    SELECT DISTINCT block_height
    FROM test_txs
    ORDER BY block_height DESC
    LIMIT 10
)
SELECT t.*
FROM test_txs t
INNER JOIN limited_blocks lb ON t.block_height = lb.block_height
ORDER BY t.block_height DESC, t.hash;

-- Демонстрация работы с разными значениями LIMIT
select 'Тест с LIMIT 5:' as info;
WITH limited_blocks AS (
    SELECT DISTINCT block_height
    FROM test_txs
    ORDER BY block_height DESC
    LIMIT 5
)
SELECT t.*
FROM test_txs t
INNER JOIN limited_blocks lb ON t.block_height = lb.block_height
ORDER BY t.block_height DESC, t.hash;
