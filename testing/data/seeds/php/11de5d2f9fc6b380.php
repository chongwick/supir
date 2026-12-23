<?php

class first {
    public static function init() {
        spl_autoload_register(array('self','load'));
    }
    public static function load($class) {}
}

class second {
    public static function init() {
        spl_autoload_register(array('self','load'));
    }
    public static function load($class){}
}

first::init();
second::init();
var_dump(spl_autoload_functions());

?>
