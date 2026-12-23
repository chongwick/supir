<?php

namespace Foo\Bar {
    const let = 5;
}

namespace {
    const let = 5;

    define('let', 'x');

    define('foo\\let', 'x');
}

?>
