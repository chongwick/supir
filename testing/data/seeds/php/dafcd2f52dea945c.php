<?php

class Demo {
    public const IS_TRUE = true;
    public const IS_FALSE = false;
}

echo new ReflectionClassConstant(Demo::class, 'IS_TRUE');
echo new ReflectionClassConstant(Demo::class, 'IS_FALSE');

echo new ReflectionClass(Demo::class);

?>
