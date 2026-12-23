<?php

class Test {
    public function __construct(public string $marker) {}
}

$a = new Test("a");
$b = new Test("b");
$c = new Test("c");
$d = new Test("d");
$e = new Test("e");

$storage = new SplObjectStorage();
$storage[$a] = 1;
$storage[$b] = 2;
$storage[$c] = 3;
$storage[$d] = 4;
$storage[$e] = 5;

echo "--- Error cases ---\n";

try {
    $storage->seek(-1);
} catch (OutOfBoundsException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    $storage->seek(5);
} catch (OutOfBoundsException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($storage->key());
var_dump($storage->current());

echo "--- Normal cases ---\n";

$storage->seek(2);
var_dump($storage->key());
var_dump($storage->current());

$storage->seek(1);
var_dump($storage->key());
var_dump($storage->current());

$storage->seek(4);
var_dump($storage->key());
var_dump($storage->current());

$storage->seek(0);
var_dump($storage->key());
var_dump($storage->current());

$storage->seek(3);
var_dump($storage->key());
var_dump($storage->current());

$storage->seek(3);
var_dump($storage->key());
var_dump($storage->current());

echo "--- With holes cases ---\n";

$storage->offsetUnset($b);
$storage->offsetUnset($d);

foreach (range(0, 2) as $index) {
    $storage->seek($index);
    var_dump($storage->key());
    var_dump($storage->current());
}

try {
    $storage->seek(3);
} catch (OutOfBoundsException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
