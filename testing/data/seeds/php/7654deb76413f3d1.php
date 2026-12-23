<?php

class foo {
    function bar () {
        var_dump(get_class());
    }
    function testNull ()
    {
        try {
            var_dump(get_class(null));
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}

class foo2 extends foo {
}

$f1 = new foo;
$f2 = new foo2;

set_error_handler(function ($severity, $message, $file, $line) {
    throw new Exception($message);
});
try {
    $f1->bar();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
set_error_handler(null);

$f2->bar();

try {
    var_dump(get_class());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump(get_class("qwerty"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump(get_class($f1));
var_dump(get_class($f2));

$f1->testNull();

echo "Done\n";
?>
