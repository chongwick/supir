<?php

set_error_handler(function($errno, $errstr) {
    var_dump($errstr);
});

try {
    var_dump(...new ArrayIterator([1, 2, "foo" => 3, 4]));
} catch (Throwable $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}

?>
