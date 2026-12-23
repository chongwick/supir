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

$precisions = [-1, 0, 1, 2];

foreach ($modes as $modeKey => $mode) {
    echo "mode: $modeKey\n";
    foreach ($precisions as $precision) {
        echo "\tprecision: $precision\n";
        echo "\t\t     0 => " . round(0, $precision, $mode) . "\n";
        echo "\t\t    -0 => " . round(-0, $precision, $mode) . "\n";
        echo "\t\t   0.0 => " . round(0.0, $precision, $mode) . "\n";
        echo "\t\t  -0.0 => " . round(-0.0, $precision, $mode) . "\n";
        echo "\n";
    }
}

?>
