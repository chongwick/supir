<?php

class Test {
    public static $foo;
    public static function method($bar) {
        Test::$foo =& $bar;
        var_dump(is_int($bar));
    }
}

Test::method(1);

?>
