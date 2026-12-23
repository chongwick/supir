<?php

#[Attribute(Attribute::TARGET_FUNCTION)]
class A1
{
    public string $name;
    public int $ttl;

    public function __construct(string $name, int $ttl = 50)
    {
        $this->name = $name;
        $this->ttl = $ttl;
    }
}

$ref = new \ReflectionFunction(#[A1('test')] function () { });

foreach ($ref->getAttributes() as $attr) {
    $obj = $attr->newInstance();

    var_dump(get_class($obj), $obj->name, $obj->ttl);
}

echo "\n";

$ref = new \ReflectionFunction(#[A1] function () { });

try {
    $ref->getAttributes()[0]->newInstance();
} catch (\Throwable $e) {
    echo 'ERROR 1: ', $e::class, ': ', $e->getMessage(), "\n";
}

echo "\n";

$ref = new \ReflectionFunction(#[A1([])] function () { });

try {
    $ref->getAttributes()[0]->newInstance();
} catch (\Throwable $e) {
    echo 'ERROR 2: ', $e::class, ': ', $e->getMessage(), "\n";
}

echo "\n";

$ref = new \ReflectionFunction(#[A2] function () { });

try {
    $ref->getAttributes()[0]->newInstance();
} catch (\Throwable $e) {
    echo 'ERROR 3: ', $e::class, ': ', $e->getMessage(), "\n";
}

echo "\n";

#[Attribute]
class A3
{
    private function __construct() { }
}

$ref = new \ReflectionFunction(#[A3] function () { });

try {
    $ref->getAttributes()[0]->newInstance();
} catch (\Throwable $e) {
    echo 'ERROR 4: ', $e::class, ': ', $e->getMessage(), "\n";
}

echo "\n";

class A5 { }

$ref = new \ReflectionFunction(#[A5] function () { });

try {
    $ref->getAttributes()[0]->newInstance();
} catch (\Throwable $e) {
    echo 'ERROR 6: ', $e::class, ': ', $e->getMessage(), "\n";
}

?>
