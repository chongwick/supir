<?php
$foo = new SplFixedArray(5);
try {
    $arrayObject = new ArrayObject($foo);
} catch (InvalidArgumentException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
