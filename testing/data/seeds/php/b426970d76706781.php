<?php

namespace Foo\Bar {
    use function strlen as _;
}

namespace {
    use function strlen as _;

    echo "OK";
}

?>
