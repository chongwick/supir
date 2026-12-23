<?php

class MyDateTime extends DateTime {};
class MyDateTimeImmutable extends DateTimeImmutable {};

$timestamps = array(
    1696883232,
    -1696883232,
    1696883232.013981,
    -1696883232.013981,
    0.123456,
    -0.123456,
    0,
    0.0,
    -0.0,
    9223372036854775808.0,  // INT64_MAX + 1
    -9223372036854777856.0, // INT64_MIN - 2048
    NAN,
    +INF,
    -INF,
    1599828571.235628,
    -1599828571.235628,
    2147483648.0,  // INT32_MAX + 1
    -2147483649.0, // INT32_MIN - 1
);

foreach ($timestamps as $ts) {
    echo 'DateTime::createFromTimestamp(' . var_export($ts, true) . '): ';
    try {
        var_dump(DateTime::createFromTimestamp($ts));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    echo 'DateTimeImmutable::createFromTimestamp(' . var_export($ts, true) . '): ';
    try {
        var_dump(DateTimeImmutable::createFromTimestamp($ts));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

echo 'MyDateTime::createFromTimestamp(' . var_export(0, true) . '): ';
try {
    var_dump(MyDateTime::createFromTimestamp(0));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo 'MyDateTimeImmutable::createFromTimestamp(' . var_export(0, true) . '): ';
try {
    var_dump(MyDateTimeImmutable::createFromTimestamp(0));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
