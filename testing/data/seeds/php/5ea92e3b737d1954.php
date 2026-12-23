<?php

$a = [];
$b = [];
$b[] = &$a;
$a[] = &$b;
var_dump(mb_convert_variables('utf-8', 'utf-8', $a));

$c = [];
$c[] = &$c;
var_dump(mb_convert_variables('utf-8', 'utf-8', $c));

$normal = ['test', 'array'];
var_dump(mb_convert_variables('utf-8', 'utf-8', $normal));

$d = ['level1' => ['level2' => ['level3' => 'data']]];
var_dump(mb_convert_variables('utf-8', 'utf-8', $d));

echo "Done\n";
?>
