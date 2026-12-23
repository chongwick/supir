<?php

// string input[, string delimiter[, string enclosure[, string escape]]]
try {
    var_dump(str_getcsv('csv_string', 'separator', '"', ''));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump(str_getcsv('csv_string', ',', 'enclosure', ''));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    var_dump(str_getcsv('csv_string', ',', '"', 'escape'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
