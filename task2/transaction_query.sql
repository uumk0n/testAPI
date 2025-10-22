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
