<?php

class C {
    public function __unserialize($data) {
        str_repeat('a', 200<<20);
    }
}

$payload = 'O:1:"C":0:{}';

var_dump(gettype(unserialize($payload)));

?>
