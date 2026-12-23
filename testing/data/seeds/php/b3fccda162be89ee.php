<?php
function f($a, $b) {
    // CONCAT allocates the result before saving the opline
    return $a . $b;
}

$a = str_repeat('a', 2 * 1024 * 1024);
$b = 'b';
// Leave ~1M below the limit so the concatenation exceeds it
$ballast = str_repeat('x', 8 * 1024 * 1024 - memory_get_usage(true) - 1024 * 1024);

// The 4th argument lands in the VM stack slot later used as EX(opline) of f()
$bogus_opline = 1;
$unused = max(0, 0, 0, $bogus_opline);
$unused = max(0, 0, f($a, $b));
?>
