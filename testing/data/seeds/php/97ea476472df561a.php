<?php

class MyDateTime extends DateTime {};
class MyDateTimeImmutable extends DateTimeImmutable {};

$microsecondList = array(
    0,
    999999,
    -1,
    1000000
);

$dt = new DateTime('2023-04-05T06:07:08.901234+00:00');
$dti = new DateTimeImmutable('2023-04-05T06:07:08.901234+00:00');
$myDt = new MyDateTime('2023-04-05T06:07:08.901234+00:00');
$myDti = new MyDateTimeImmutable('2023-04-05T06:07:08.901234+00:00');

echo 'DateTime::getMicrosecond(): ' . var_export($dt->getMicrosecond(), true) . "\n";
var_dump($dt);

echo 'DateTimeImmutable::getMicrosecond(): ' . var_export($dti->getMicrosecond(), true) . "\n";
var_dump($dti);

echo 'MyDateTime::getMicrosecond(): ' . var_export($myDt->getMicrosecond(), true) . "\n";
var_dump($myDt);

echo 'MyDateTimeImmutable::getMicrosecond(): ' . var_export($myDti->getMicrosecond(), true) . "\n";
var_dump($myDti);

foreach ($microsecondList as $microsecond) {
    echo "##################################\n";

    echo 'DateTime::setMicrosecond('.var_export($microsecond, true).'): ';
    try {
        var_dump($dt->setMicrosecond($microsecond));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    echo 'DateTime::getMicrosecond(): ' . var_export($dt->getMicrosecond(), true) . "\n";

    echo 'DateTimeImmutable::setMicrosecond('.var_export($microsecond, true).'): ';
    try {
        var_dump($dti->setMicrosecond($microsecond));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    echo 'DateTimeImmutable::getMicrosecond(): ' . var_export($dti->getMicrosecond(), true) . "\n";

    echo 'MyDateTime::setMicrosecond('.var_export($microsecond, true).'): ';
    try {
        var_dump($myDt->setMicrosecond($microsecond));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    echo 'MyDateTime::getMicrosecond(): ' . var_export($myDt->getMicrosecond(), true) . "\n";

    echo 'MyDateTimeImmutable::setMicrosecond('.var_export($microsecond, true).'): ';
    try {
        var_dump($myDti->setMicrosecond($microsecond));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    echo 'MyDateTimeImmutable::getMicrosecond(): ' . var_export($myDti->getMicrosecond(), true) . "\n";
}
?>
