<?php
function f($a) {
    return $a . $a;
}

// The concatenation exceeds twice the limit
$a = str_repeat('a', 24 * 1024 * 1024);

// The 4th argument lands in the VM stack slot later used as EX(opline) of f()
$bogus_opline = 1;
$unused = max(0, 0, 0, $bogus_opline);
$unused = max(0, 0, f($a));
?>
