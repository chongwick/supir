<?php

use Random\IntervalBoundary;
use Random\Randomizer;

function randomizer(): Randomizer
{
    return new Randomizer();
}

foreach ([
    IntervalBoundary::ClosedClosed,
    IntervalBoundary::ClosedOpen,
    IntervalBoundary::OpenClosed,
    IntervalBoundary::OpenOpen,
] as $boundary) {
    echo $boundary->name, PHP_EOL;

    try {
        var_dump(randomizer()->getFloat(NAN, 0.0, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(INF, 0.0, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(-INF, 0.0, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(0.0, NAN, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(0.0, INF, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(0.0, -INF, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(0.0, -0.1, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        var_dump(randomizer()->getFloat(0.0, 0.0, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        // Both values round to the same float.
        var_dump(randomizer()->getFloat(100_000_000_000_000_000.0, 100_000_000_000_000_000.1, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }

    try {
        // There is no float between the two parameters, thus making the OpenOpen interval empty.
        var_dump(randomizer()->getFloat(1.0, 1 + PHP_FLOAT_EPSILON, $boundary));
    } catch (ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }
}

?>
