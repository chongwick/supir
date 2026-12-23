<?php

function foo()
{
  echo "foo!\n";
}

class bar
{
    function barfoo ()
    { echo "bar!\n"; }
}

unset($obj);

try {
    register_shutdown_function(array($obj,""));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    register_shutdown_function(array($obj,"some string"));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    register_shutdown_function(array(0,""));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    register_shutdown_function(array('bar','foo'));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    register_shutdown_function(array(0,"some string"));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

try {
    register_shutdown_function('bar');
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

register_shutdown_function('foo');

try {
    register_shutdown_function(array('bar','barfoo'));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

$obj = new bar;

try {
    register_shutdown_function(array($obj,'foobar'));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

register_shutdown_function(array($obj,'barfoo'));

?>
