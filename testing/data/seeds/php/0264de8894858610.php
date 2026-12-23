<?php

$numbers = [
    0,
    1,
    -1,
    1.0,
    -1.0,
    2,
    -2,
    2.1,
    -2.1,
    0.1,
    -0.1,
    0.0,
    -0.0,
    10,
    -10,
    INF,
    -INF,
    NAN,
];

function safe_to_string(int|float $number): string {
    if (is_nan($number)) {
        return 'NAN';
    }
    return $number;
}

foreach ($numbers as $base) {
    foreach ($numbers as $exp) {
        echo str_pad(safe_to_string($base), 4, " ", STR_PAD_LEFT),
            " ** ",
            str_pad(safe_to_string($exp), 4),
            " = ",
            safe_to_string(fpow($base, $exp)),
            PHP_EOL;
    }
}
?>
