<?php

class Test {
    public ?int $null = null;
    public int|false $false = false;
    public ?ArrayAccess $object = null;
    public ?array $array = null;

    public function assign() {
        $this->null["k"] = 1;
    }

    public function append() {
        $this->null[] = 1;
    }

    public function nested() {
        $this->null["k"]["l"] = 1;
    }

    public function reference() {
        $ref = &$this->null["k"];
    }

    public function assignFalse() {
        $this->false["k"] = 1;
    }

    public function assignObject() {
        $this->object["k"] = 1;
    }

    public function assignArray() {
        $this->array["k"] = 1;
    }
}

foreach (['assign', 'append', 'nested', 'reference', 'assignFalse', 'assignObject', 'assignArray'] as $method) {
    $test = new Test;
    try {
        $test->$method();
        echo "$method: no exception\n";
    } catch (TypeError $e) {
        echo "$method: ", $e::class, ": ", $e->getMessage(), "\n";
    }
    echo json_encode($test), "\n";
}

$test = new Test;
$test->object = new ArrayObject;
$test->assignObject();
var_dump($test->object["k"]);

?>
