<?php
class MyStringable {
    public function __toString(): string {
        return "0";
    }
}

unserialize("{}", ["allowed_classes" => [new MyStringable]]);
?>
