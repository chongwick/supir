<?php

class A {
    const B = parent::C;
}

try {
    A::B;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
