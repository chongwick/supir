<?php
$i1 = \DateInterval::createFromDateString('+1 month');
print_r($i1);

$s = serialize($i1);
print_r($s);

echo "\n";

$i2 = unserialize($s);
print_r($i2);

var_dump($i1->days, $i2->days);
?>
