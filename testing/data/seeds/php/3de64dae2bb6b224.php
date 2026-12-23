<?php
final class FinalClass {
    public static $prop = 'FinalClass';

    function get() {
        return static::$prop;
    }
}

class NonFinal {
    public static $prop = 'NonFinal';

    function get() {
        return static::$prop;
    }
}

class NonFinalChild extends NonFinal {
    public static $prop = 'NonFinalChild';
}

foreach ([new FinalClass, new FinalClass, new NonFinal, new NonFinalChild, new NonFinal] as $obj) {
    var_dump($obj->get());
}
?>
