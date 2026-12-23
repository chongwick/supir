<?php

class MyIterator implements Iterator {
    public function valid(): bool { return true; }
    public function next(): void {}
    public function rewind(): void {}
    public function current(): mixed { return null; }
    public function key(): mixed {return ""; }
}

$f = new MyIterator;
echo "-----( Try to iterate with &\$value: )-----\n";
foreach ($f as $k=>&$v) {
    echo "$k => $v\n";
}

?>
