<?php

class SerializingTest implements JsonSerializable
{
    public $a = 1;

    public function __debugInfo()
    {
        return [ 'result' => $this->a ];
    }

    public function jsonSerialize(): mixed
    {
        print_r($this);
        return $this;
    }
}

var_dump(json_encode(new SerializingTest()));
echo "---------\n";
var_dump(new SerializingTest());

?>
