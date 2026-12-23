<?php

namespace Foo;
try {
    ('\bar')();
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
