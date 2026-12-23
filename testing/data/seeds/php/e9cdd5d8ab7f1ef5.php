<?php

foreach ([PHP_INT_MIN, PHP_INT_MAX] as $length) {
	$a = [PHP_INT_MAX];
	$offset = PHP_INT_MAX;
	var_dump(array_splice($a,$offset, $length));
	$a = [PHP_INT_MAX];
	$offset = PHP_INT_MIN;
	var_dump(array_splice($a,$offset, $length));
	$a = ["a" => PHP_INT_MAX];
	$offset = PHP_INT_MAX;
	var_dump(array_splice($a,$offset, $length));
	$a = ["a" => PHP_INT_MAX];
	$offset = PHP_INT_MIN;
	var_dump(array_splice($a,$offset, $length));
}
