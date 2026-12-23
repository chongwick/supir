<?php

enum Enum_ {
    case Foo;
    const Bar = self::Foo;
}

enum IntEnum: int {
    case Foo = 0;
    const Bar = self::Foo;
}

function test(string $enumName, string $caseName) {
    try {
        $reflectionEnum = new ReflectionEnum($enumName);
        var_dump($reflectionEnum->getCase($caseName));
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

test(Enum_::class, 'Foo');
test(Enum_::class, 'Bar');
test(Enum_::class, 'Baz');

test(IntEnum::class, 'Foo');
test(IntEnum::class, 'Bar');
test(IntEnum::class, 'Baz');

?>
