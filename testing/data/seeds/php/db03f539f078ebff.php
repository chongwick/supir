<?php
class C {
    public static $x;
}

$rc = new ReflectionClass('C');
try {
    var_dump($rc->getStaticPropertyValue("x", "default value", 'blah'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($rc->getStaticPropertyValue());
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($rc->getStaticPropertyValue(null));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($rc->getStaticPropertyValue(1.5, 'def'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($rc->getStaticPropertyValue(array(1,2,3)));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}


?>
