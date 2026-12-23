<?php

enum Foo {
    case Bar;
}

new ArrayObject(Foo::Bar);

?>
