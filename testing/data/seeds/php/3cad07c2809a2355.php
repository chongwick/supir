<?php
echo "*** Testing array_multisort() : natural sorting case-insensitive\n";

$a = array(
    'Second',
    'First.1',
    'First.2',
    'First.3',
    'Twentieth',
    'Tenth',
    'Third',
);

$b = array(
    '2 a',
    '1 bb 1',
    '1 bB 2',
    '1 BB 3',
    '20 c',
    '10 d',
    '3 e',
);

array_multisort($b, SORT_NATURAL | SORT_FLAG_CASE, $a);

var_dump($a, $b);

?>
