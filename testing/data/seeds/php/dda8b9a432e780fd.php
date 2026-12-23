<?php
function test(array $rows) {
    $ids = array_column($rows, "id");
    $ids[] = 1;
    return $ids;
}
var_dump(test([]));
?>
