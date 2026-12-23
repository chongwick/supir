<?php
function uninitialized(): SplFileObject {
    return (new ReflectionClass(SplFileObject::class))->newInstanceWithoutConstructor();
}

try {
    (new ReflectionMethod(SplFileObject::class, "fputcsv"))->invoke(uninitialized(), []);
} catch (Error $e) {
    echo 'fputcsv: ', $e::class, ': ', $e->getMessage(), "\n";
}

try {
    (new ReflectionMethod(SplFileObject::class, "next"))->invoke(uninitialized());
} catch (Error $e) {
    echo 'next: ', $e::class, ': ', $e->getMessage(), "\n";
}

$obj = uninitialized();
(new ReflectionMethod(SplFileObject::class, "setFlags"))->invoke($obj, SplFileObject::READ_AHEAD);
try {
    (new ReflectionMethod(SplFileObject::class, "next"))->invoke($obj);
} catch (Error $e) {
    echo 'next (READ_AHEAD): ', $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done\n";
?>
