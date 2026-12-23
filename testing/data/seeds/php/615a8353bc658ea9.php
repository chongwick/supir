<?php

class Test {
    public int $prop;
}

$s = <<<'STR'
O:4:"Test":1:{s:4:"prop";O:8:"stdClass":1:{s:1:"y";R:2;}}
STR;
try {
    var_dump(unserialize($s));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$s = <<<'STR'
O:4:"Test":1:{s:4:"prop";a:1:{i:0;R:2;
STR;
var_dump(unserialize($s));

?>
