<?php
var_dump(class_exists('Foo'));
try {
   new Foo();
} catch (Throwable $ex) {
	echo $ex::class, ': ', $ex->getMessage(), "\n";
}
?>
