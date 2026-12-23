<?php
class Test {
    readonly array $prop;
}

$test = new Test;

try {
    throw new Exception;
} catch (Exception) {}

$appendProp2 = (function() {
    $this->prop[] = 1;
})->bindTo($test, Test::class);
$appendProp2();
?>
