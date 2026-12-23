<?php

define('TEST_TEST', 1);

class TestClass2 {
    function __construct() {}
}

class TestClass extends TestClass2 {
    var $test = [
        TEST_TEST => 'test'
    ];
}

var_dump(new TestClass());

?>
