<?php

class Test {
    public function __unserialize(array $data) { }
}

var_dump(unserialize('O:4:"Test":1:{}'));

?>
