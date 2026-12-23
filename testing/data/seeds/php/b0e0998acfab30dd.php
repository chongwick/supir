<?php declare(strict_types = 1);

use Random\Engine\Xoshiro256StarStar;

echo "Random integer seed", PHP_EOL;
$engine = new Xoshiro256StarStar(random_int(PHP_INT_MIN, PHP_INT_MAX));
echo PHP_EOL, PHP_EOL;

echo "Random string seed", PHP_EOL;
$engine = new Xoshiro256StarStar(random_bytes(32));
echo PHP_EOL, PHP_EOL;

echo "Invalid data type", PHP_EOL;
try {
    $engine = new Xoshiro256StarStar(1.0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
echo PHP_EOL, PHP_EOL;

echo "Invalid string seed length", PHP_EOL;
try {
    $engine = new Xoshiro256StarStar('foobar');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
echo PHP_EOL, PHP_EOL;

echo "Null seed", PHP_EOL;
try {
    $engine = new Xoshiro256StarStar(str_repeat("\x00", 32));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
echo PHP_EOL, PHP_EOL;

echo "Valid string seed", PHP_EOL;
$engine = new Xoshiro256StarStar(str_repeat("\x01\x02\x03\x04\x05\x06\x07\x08", 4));

var_dump($engine);

for ($i = 0; $i < 1000; $i++) {
    $engine->generate();
}

var_dump(bin2hex($engine->generate()));

?>
