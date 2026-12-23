<?php declare(strict_types = 1);

use Random\Engine\PcgOneseq128XslRr64;

echo "Random integer seed", PHP_EOL;
$engine = new PcgOneseq128XslRr64(random_int(PHP_INT_MIN, PHP_INT_MAX));
echo PHP_EOL, PHP_EOL;

echo "Random string seed", PHP_EOL;
$engine = new PcgOneseq128XslRr64(random_bytes(16));
echo PHP_EOL, PHP_EOL;

echo "Invalid data type", PHP_EOL;
try {
    $engine = new PcgOneseq128XslRr64(1.0);
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
echo PHP_EOL, PHP_EOL;

echo "Invalid string seed length", PHP_EOL;
try {
    $engine = new PcgOneseq128XslRr64('foobar');
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
echo PHP_EOL, PHP_EOL;

echo "Valid string seed", PHP_EOL;
$engine = new PcgOneseq128XslRr64(str_repeat("\x01\x02\x03\x04\x05\x06\x07\x08", 2));

var_dump($engine);

for ($i = 0; $i < 1000; $i++) {
    $engine->generate();
}

var_dump(bin2hex($engine->generate()));

?>
