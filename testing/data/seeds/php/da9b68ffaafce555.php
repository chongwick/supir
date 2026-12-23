<?php
define('ROW', 10);
define('COL', 10);
function count_live_neighbors($board, $row, $col) {
    $live_neighbors = 0;
    if ($col + 1 < COL && $board[$row][$col + 1] == 1) $live_neighbors++;
    if ($row - 1 >= 0 && $col - 1 >= 0 && $board[$row - 1][$col - 1] == 1) $live_neighbors++;
    if ($row >= 1 && $col + 1 < COL && $board[$row - 1][$col + 1] == 1) $live_neighbors++;
    return $live_neighbors;
}
$board = [
    [1,1,0,0,1,1,1,1,1,0],
    [0,1,0,1,1,0,0,1,0,0],
    [0,1,0,0,1,0,0,0,1,0],
    [0,0,1,1,1,1,1,0,0,0],
    [1,1,1,1,1,1,0,1,1,0],
    [0,1,0,0,1,1,1,0,1,0],
    [0,1,1,0,1,1,1,1,0,0],
    [1,1,0,0,0,0,1,1,1,0],
    [1,0,0,1,1,0,1,1,0,1],
    [0,0,1,1,1,0,1,1,0,1],
];
for ($i = 0; $i < ROW; $i++) {
    for ($j = 0; $j < COL; $j++) {
        echo count_live_neighbors($board, $i, $j), ",";
    }
    echo "\n";
}
?>
