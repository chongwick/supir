<?php
set_error_handler(function (int $errno, string $errstr) {
    throw new Exception($errstr);
});

class A {
    public static function foo() {}

    public static function test() {
        register_shutdown_function(['self', 'foo']);
    }
}

try {
    A::test();
} catch (Exception $e) {
    echo $e->getMessage(), "\n";
}
?>
