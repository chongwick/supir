<?php
class foo {
        public $x = "bar";
}
$z = array(new foo(), 2, "3");
$s = serialize($z);

class Name {
    public function __toString(): string {
        return 'Foo';
    }
}

$o = new Name();

var_dump(unserialize($s, ["allowed_classes" => [$o]]));
?>
