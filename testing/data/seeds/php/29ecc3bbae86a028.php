<?php
namespace Test;
function f(&$a = null, &$b = null) { $b++; }
function g(int $s) {
	f(b: $s);
	return $s + 1;
}
for ($i = 0; $i < 5; $i++) {
	var_dump(g(41));
}
?>
