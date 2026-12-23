<?php

$tests = [
    'string' => fn() => array_map(strtoupper(...), "str"),
    'int' => fn() => array_map(strtoupper(...), 1),
    'float' => fn() => array_map(strtoupper(...), 1.5),
    'true' => fn() => array_map(strtoupper(...), true),
    'null' => fn() => array_map(strtoupper(...), null),
    'folded string' => fn() => array_map(strtoupper(...), "a" . "b"),
    'static call' => fn() => array_map(Foo::bar(...), "str"),
];

foreach ($tests as $name => $test) {
    try {
        $test();
    } catch (Throwable $e) {
        echo $name, ': ', get_class($e), ': ', $e->getMessage(), "\n";
    }
}

?>
