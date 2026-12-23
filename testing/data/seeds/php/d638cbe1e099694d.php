<?php
$modes = [
    "PHP_ROUND_HALF_UP" => PHP_ROUND_HALF_UP,
    "PHP_ROUND_HALF_DOWN" => PHP_ROUND_HALF_DOWN,
    "PHP_ROUND_HALF_EVEN" => PHP_ROUND_HALF_EVEN,
    "PHP_ROUND_HALF_ODD" => PHP_ROUND_HALF_ODD,
    "PositiveInfinity" => RoundingMode::PositiveInfinity,
    "NegativeInfinity" => RoundingMode::NegativeInfinity,
    "TowardsZero" => RoundingMode::TowardsZero,
    "AwayFromZero" => RoundingMode::AwayFromZero,
];

$numbers = [
    2.5,
    -2.5,
    3.5,
    -3.5,
    7,
    -7,
    15.51,
    -15.51,
    5,
    -5,
    0.61,
    0.69,
    0.65,
    -0.65,
    1.9999,
    -1.9999,
    0.0001,
    -0.0001,
];
$precisions = [-1, 0, 1, 2, 10];

foreach ($modes as $modeKey => $mode) {
    echo "mode: $modeKey\n";
    foreach ($precisions as $precision) {
        echo "\tprecision: $precision\n";
        foreach ($numbers as $number) {
            $result = round($number, $precision, $mode);
            echo "\t\t" .
                str_pad($number, 7, " ", STR_PAD_LEFT) .
                " => $result\n";
        }
        echo "\n";
    }
}

?>
