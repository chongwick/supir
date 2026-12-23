<?php

class Foo {
	public function __get($name) { return $name; }
}

try {
	${'---'} = 'abc';
	var_dump(${'---'});
	assert(!${'---'});
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	$f = new Foo();
	var_dump($f->{'---'});
	assert(!$f->{'---'});
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
