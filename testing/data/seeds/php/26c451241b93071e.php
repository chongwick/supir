<?php

function test($class)
{
    echo "====>$class\n";
    try
    {
        $ref = new ReflectionClass($class);
    }
    catch (Throwable $e)
    {
        echo $e::class, ': ', $e->getMessage(), "\n";
        return; // only here
    }

    echo "====>newInstance()\n";
    try
    {
        var_dump($ref->newInstance());
    }
    catch (Throwable $e)
    {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    catch (Throwable $e)
    {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    echo "====>newInstance(25)\n";
    try
    {
        var_dump($ref->newInstance(25));
    }
    catch (Throwable $e)
    {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    echo "====>newInstance(25, 42)\n";
    try
    {
        var_dump($ref->newInstance(25, 42));
    }
    catch (Throwable $e)
    {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }

    echo "\n";
}

spl_autoload_register(function ($class) {
    echo __FUNCTION__ . "($class)\n";
});

test('Class_does_not_exist');

Class NoCtor
{
}

test('NoCtor');

Class WithCtor
{
    function __construct()
    {
        echo __METHOD__ . "()\n";
        var_dump(func_get_args());
    }
}

test('WithCtor');

Class WithCtorWithArgs
{
    function __construct($arg)
    {
        echo __METHOD__ . "($arg)\n";
        var_dump(func_get_args());
    }
}

test('WithCtorWithArgs');

?>
