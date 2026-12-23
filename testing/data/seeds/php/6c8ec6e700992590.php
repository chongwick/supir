<?php

try {
    var_dump(strncmp("test ", "e", -1));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(strncmp("test ", "e", 10));
var_dump(strncmp("test ", "e", 0));

try {
    var_dump(strncasecmp("test ", "E", -1));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(strncasecmp("test ", "E", 10));
var_dump(strncasecmp("test ", "E", 0));

?>
