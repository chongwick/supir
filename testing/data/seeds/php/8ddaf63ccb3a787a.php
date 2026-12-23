<?php
class Test {
    private $priv;
    public function __sleep() {
        return ["\0Test\0priv", "priv"];
    }
}
$s = serialize(new Test);
var_dump(str_replace("\0", '\0', $s));
?>
