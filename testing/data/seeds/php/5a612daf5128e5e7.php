<?php

namespace Foo\Bar {
    const _ = 5;
}

namespace {
    const _ = 5;

    define('_', 'x');

    define('foo\\_', 'x');
}

?>
