<?php
class Test {
    public static $prop;
}
Test::$prop =& $v + UNDEF;
?>
