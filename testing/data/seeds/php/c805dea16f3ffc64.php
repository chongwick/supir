<?php
class Test implements Countable {
    #[ReturnTypeWillChange]
    public function count() {
        return $some;
    }
}

$obj = new Test();

$a = array();
$b =& $a['test'];
var_dump($a);

$t = count($obj);

$a = array();
$b =& $a['test'];
var_dump($a);
?>
