<?php
$mycallable = greeter(...);

function greeter(string $name) {
    echo "Hello, {$name}!";
}
  
$mycallable("world");
?>
