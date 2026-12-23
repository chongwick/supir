<?php

$modes = [
    COUNT_NORMAL,
    COUNT_RECURSIVE,
    0,
    1,
    -1,
    2,
    TRUE,
    FALSE,
];

foreach ($modes as $mode) {
    try {
        var_dump(count([], $mode));
    } catch (Throwable $error) {
        echo $error::class, ': ', $error->getMessage(), "\n";
    }
}
?>
