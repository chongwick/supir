<?php
class foo {
    function bar() {
        echo "ok\n";
    }
}
var_dump(is_callable(array('foo','bar')));
try {
    foo::bar();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(is_callable(array('Exception','getMessage')));
try {
    Exception::getMessage();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
