<?php

class SerializingTest implements JsonSerializable
{
    public $a = 1;

    public function jsonSerialize(): mixed
    {
        var_dump($this);
        return $this;
    }
}

var_dump(json_encode(new SerializingTest()));

?>
