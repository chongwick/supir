<?php
echo "*** Testing array_multisort() : natural sorting\n";

$a = array(
    'Second',
    'First',
    'Twentieth',
    'Tenth',
    'Third',
);

$b = array(
    '2 a',
    '1 b',
    '20 c',
    '10 d',
    '3 e',
);

array_multisort($b, SORT_NATURAL, $a);

var_dump($a, $b);

?>
