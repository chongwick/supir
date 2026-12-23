<?php
foreach (RoundingMode::cases() as $mode) {
    foreach ([
        1.0,
        -1.0,
        1.2,
        -1.2,
        1.7,
        -1.7,
        1.5,
        -1.5,
        2.5,
        -2.5
    ] as $number) {
        printf("%-20s: %+.17g -> %+.17g\n", $mode->name, $number, round($number, 0, $mode));
    }
}
?>
