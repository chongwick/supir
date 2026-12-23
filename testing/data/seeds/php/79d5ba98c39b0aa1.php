<?php

namespace Foo\Bar {
    const is = 5;
}

namespace {
    const is = 5;

    define('is', 'x');

    define('foo\\is', 'x');
}

?>
