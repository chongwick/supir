<?php
class Helper {
    public function __call($name, $args) {}
}

try {
    (new ReflectionClass('ReflectionClass'))->newLazyGhost([new Helper, 'foo']);
} catch (Error $e) {
    echo $e->getMessage(), "\n";
}
?>
