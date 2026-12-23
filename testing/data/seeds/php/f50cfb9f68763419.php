<?php
$m = new SplStack;
$m[] = new stdClass;
$m[] = new stdClass;

foreach ($m as $l) {
    unset($m[0]);
    unset($m[0]);
}

var_dump($m);
?>
