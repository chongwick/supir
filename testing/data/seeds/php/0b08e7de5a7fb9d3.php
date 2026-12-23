<?php

namespace Foo {
    const C = 42;
}

namespace {
    const C = 43;

    var_dump(new \ReflectionConstant('C'));
    var_dump(new \ReflectionConstant('\\C'));
    var_dump(new \ReflectionConstant('Foo\\C'));
    var_dump(new \ReflectionConstant('\\Foo\\C'));
    var_dump((new \ReflectionConstant('C'))->inNamespace());
    var_dump((new \ReflectionConstant('\\C'))->inNamespace());
    var_dump((new \ReflectionConstant('Foo\\C'))->inNamespace());
    var_dump((new \ReflectionConstant('\\Foo\\C'))->inNamespace());
    var_dump((new \ReflectionConstant('C'))->getNamespaceName());
    var_dump((new \ReflectionConstant('\\C'))->getNamespaceName());
    var_dump((new \ReflectionConstant('Foo\\C'))->getNamespaceName());
    var_dump((new \ReflectionConstant('\\Foo\\C'))->getNamespaceName());
    var_dump((new \ReflectionConstant('C'))->getShortName());
    var_dump((new \ReflectionConstant('\\C'))->getShortName());
    var_dump((new \ReflectionConstant('Foo\\C'))->getShortName());
    var_dump((new \ReflectionConstant('\\Foo\\C'))->getShortName());
}

?>
