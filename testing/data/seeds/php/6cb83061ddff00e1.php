<?php
set_error_handler(function($code, $message) {
  var_dump($code, $message);
});

$x= null;
try {
    var_dump($x->method());
} catch (Throwable $e) {
  echo $e::class, ': ', $e->getCode(), ': ', $e->getMessage(), "\n";
}
echo "Alive\n";
?>
