<?php

class Bar { const FOO = "foo"; }

try {
    Bar::FOO?->length();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
