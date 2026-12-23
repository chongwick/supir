<?php

function f1()
{
    echo "foo\n";
}

assert_options(ASSERT_CALLBACK, "f1");
var_dump(assert_options(ASSERT_CALLBACK));

try {
    assert(false);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

echo "\n";

assert_options(ASSERT_CALLBACK, null);
var_dump(assert_options(ASSERT_CALLBACK));

try {
    assert(false);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
