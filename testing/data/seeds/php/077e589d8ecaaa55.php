<?php

echo new ReflectionConstant('NAN');
echo new ReflectionConstant('INF');

class Demo {
    public const MY_NAN = NAN;
    public const MY_INF = INF;
    public const MY_FLOAT = 1.5;
    public const MY_WHOLE = 2.0;
}

echo new ReflectionClassConstant(Demo::class, 'MY_NAN');
echo new ReflectionClassConstant(Demo::class, 'MY_INF');
echo new ReflectionClassConstant(Demo::class, 'MY_FLOAT');
echo new ReflectionClassConstant(Demo::class, 'MY_WHOLE');

?>
