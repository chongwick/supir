<?php
try {
    var_dump(password_hash("foo"));
} catch (\Throwable $e) {
    echo $e, PHP_EOL;
}
try {
    var_dump(password_hash("foo", "Invalid"));
} catch (\Throwable $e) {
    echo $e, PHP_EOL;
}
?>
