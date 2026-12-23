<?php
$var = -PHP_INT_MAX - 1;
try {
	range($var,1,$var);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
