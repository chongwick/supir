<?php
spl_autoload_register(function ($name) {
  echo "In autoload: ";
  var_dump($name);
});

try {
  new ReflectionMethod("UndefC", "test");
}
catch (ReflectionException $e) {
  echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
