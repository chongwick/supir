<?php
echo "Too many arguments:\n";
Class C implements Iterator {
    function current(): mixed {}
    function next(): void {}
    function key(): mixed {}
    function valid(): bool {}
    function rewind(): void {}
}

try {
  var_dump(new ArrayObject(new stdClass, 0, "C", "extra"));
} catch (TypeError $e) {
  echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
