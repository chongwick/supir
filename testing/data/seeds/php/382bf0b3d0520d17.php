<?php
class A {public $a;}

var_dump(unserialize('O:1:"A":1x{s:1:"a";N;}'));
                    //0123456789012345678901
var_dump(unserialize('O:1:"A":1:xs:1:"a";N;}'));
                    //0123456789012345678901
?>
