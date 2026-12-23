<?php

$v = new class {
    function __destruct() {
        throw new Exception("foo");
    }
};

try {
    foreach ([1, 2] as $v) {
        var_dump($v);
    }
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
