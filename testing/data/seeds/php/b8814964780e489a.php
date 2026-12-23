<?php
class BaseClass
{
    public static function callback(): Closure
    {
        return static fn () => self::class . ', ' . static::class;
    }
}

class ChildClass extends BaseClass
{
}

$reflection = new ReflectionFunction(ChildClass::callback());
echo $reflection->invoke(), "\n";
echo $reflection->invokeArgs([]), "\n";
?>
