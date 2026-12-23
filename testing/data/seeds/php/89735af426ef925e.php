<?php
$vals = [PHP_INT_MIN, PHP_INT_MAX, -1, 0, 1];
foreach ($vals as $val) {
    var_dump(mb_split('\d', '123', $val));
}
?>
