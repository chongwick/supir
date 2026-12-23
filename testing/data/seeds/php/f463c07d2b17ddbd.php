<?php
$res = mb_eregi(".+Isssǰ", ".+Isssǰ");
if (is_bool($res)) {
    echo "ok\n";
} else {
    var_dump($res);
}
?>
