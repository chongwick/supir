<?php
namespace Test;

function greeter(string $name) {
  echo "Hello, {$name}!";
}

$mycallable = greeter(...);

$mycallable("world");
?>
