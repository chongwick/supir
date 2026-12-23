<?php

enum Enum_ {
    case Foo;
    case Bar;
    const Baz = self::Bar;
}

enum IntEnum: int {
  case Foo = 0;
  case Bar = 1;
  const Baz = self::Bar;
}

var_dump((new ReflectionEnum(Enum_::class))->getCases());
var_dump((new ReflectionEnum(IntEnum::class))->getCases());

?>
