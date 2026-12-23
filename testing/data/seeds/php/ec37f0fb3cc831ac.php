<?php

class NotSerializable implements Serializable {
    public function serialize() {
        return null;
    }

    public function unserialize($serialized) {
    }
}

$obj = new NotSerializable();
$data = [$obj, $obj];
var_dump($s = serialize($data));
var_dump(unserialize($s));

?>
