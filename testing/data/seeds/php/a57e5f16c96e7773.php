<?php
class EnglishMealIterator implements Iterator {
    private $pos=0;
    private $myContent=array("breakfast", "dinner", "tea");

    public function valid(): bool {
        global $indent;
        echo "$indent--> " . __METHOD__ . " ($this->pos)\n";
        return $this->pos<3;
    }

    public function next(): void {
        global $indent;
        echo "$indent--> " . __METHOD__ . " ($this->pos)\n";
        $this->myContent[$this->pos++];
    }

    public function rewind(): void {
        global $indent;
        echo "$indent--> " . __METHOD__ . " ($this->pos)\n";
        $this->pos=0;
    }

    public function current(): mixed {
        global $indent;
        echo "$indent--> " . __METHOD__ . " ($this->pos)\n";
        return $this->myContent[$this->pos];
    }

    public function key(): mixed {
        global $indent;
        echo "$indent--> " . __METHOD__ . " ($this->pos)\n";
        return "meal " . $this->pos;
    }

}

class A1 implements IteratorAggregate {
    function getIterator(): Traversable {
        return new EnglishMealIterator;
    }
}

class A2 implements IteratorAggregate {
    function getIterator(): Traversable {
        return new A1;
    }
}

class A3 implements IteratorAggregate {
    function getIterator(): Traversable {
        return new A2;
    }
}

echo "\n-----( A1: )-----\n";
foreach (new A1 as $k=>$v) {
    echo "$k => $v\n";
}

echo "\n-----( A2: )-----\n";
foreach (new A2 as $k=>$v) {
    echo "$k => $v\n";
}

echo "\n-----( A3: )-----\n";
foreach (new A3 as $k=>$v) {
    echo "$k => $v\n";
}

?>
