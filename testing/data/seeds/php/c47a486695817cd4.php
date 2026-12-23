<?php

class Foo {
	public static $p = true;
	public const C = true;

	public static function m() {
		return true;
	}
}

$foo = new Foo();
const bar = 'Foo';
const baz = new stdClass();

try {
	assert(!$foo instanceof (bar));
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	assert(!new (bar)());
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	assert(!(bar)::m());
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	assert(!(bar)::$p);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	assert(!(bar)::C);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
	assert((baz)::class !== 'stdClass');
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
