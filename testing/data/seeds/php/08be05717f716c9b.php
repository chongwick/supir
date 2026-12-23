<?php

class Test {
    public function __serialize() {
        return $this;
    }
}

try {
    serialize(new Test);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
