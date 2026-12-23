<?php
try {
    var_dump(DateInterval::createFromDateString(str_repeat("\x01", 4 * 1024 * 1024)));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
