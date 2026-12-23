<?php

try {
	$foo = 'abc';
	var_dump("{{$foo}}");
	var_dump("{$foo}");
	assert(!"{{$foo}}");
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
