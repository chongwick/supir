<?php

class TrampolineTest {
    public function __call(string $name, array $arguments) {
        echo 'Trampoline for ', $name, PHP_EOL;
        var_dump($arguments);
        if ($name === 'trampolineThrow') {
            throw new Exception('boo');
        }
    }
}
$o = new TrampolineTest();
$callback = [$o, 'trampoline'];
$callbackThrow = [$o, 'trampolineThrow'];

$it = new RecursiveArrayIterator([1, 21, 22]);

try {
    $iterations = iterator_apply($it, $callback);
    var_dump($iterations);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    iterator_apply($it, $callbackThrow);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
try {
    iterator_apply($it, $callback, 'not an array');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
