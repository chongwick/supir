<?php
$a = [-5 => 'hello', 'world', 2 => 'positive', 'check' => 'extracted'];

function foo(array $a) {
	extract($a, EXTR_PREFIX_ALL, 'prefix');
	var_dump(get_defined_vars());
}

foo($a);
?>
