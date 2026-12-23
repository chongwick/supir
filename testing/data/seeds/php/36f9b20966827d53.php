<?php
class Foo {
}
var_dump(class_exists('Test'));
try {
    new Test();
} catch (Throwable $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
?>
