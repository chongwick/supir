<?php
$d = new DateTime('2011-01-15 00:00:00');
try {
    var_dump(strtotime('-1 month', $d));
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
