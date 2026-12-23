<?php
$r = new ReflectionClass('DemoTrait');
echo $r . "\n";
$attributes = $r->getAttributes();
var_dump($attributes);
try {
	$attributes[1]->newInstance();
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
