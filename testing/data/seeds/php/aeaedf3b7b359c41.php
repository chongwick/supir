<?php
$str = "hello";

$list = [];
for ($i = 0; $i < 500000; $i++) {
    $list[] = "UTF-8";
}

var_dump(mb_detect_encoding($str, $list, false));
echo "Done";
?>
