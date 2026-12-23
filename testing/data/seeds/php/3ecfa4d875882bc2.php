<?php
$str = 'abc 123 #",; $foo';

echo mb_ereg_replace_callback('(\S+)', function ($m) {
    return $m[1].'('.strlen($m[1]).')';
}, $str), "\n";

echo mb_ereg_replace_callback('(?<word>\w+) (?<digit>\d+).*', function ($m) {
    return sprintf("%s-%s", $m['digit'], $m['word']);
}, $str), "\n";
?>
