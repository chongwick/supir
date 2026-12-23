<?php
class MyStringable {
    public function __construct(private string $data) {}
    public function __tostring() {
        array_multisort([]); // Trigger update of array sort globals in happy path
        return $this->data;
    }
}

$inputs = [
    new MyStringable('3'),
    new MyStringable('1'),
    new MyStringable('2'),
];

var_dump(array_multisort($inputs, SORT_STRING));
var_dump($inputs);
?>
