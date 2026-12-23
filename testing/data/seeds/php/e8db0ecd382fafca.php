<?php
$rc = new ReflectionClass("stdClass");
try {
  $rc2 = clone($rc);
} catch (Throwable $e) {
  echo $e::class, ": ", $e->getMessage(), PHP_EOL;
}
?>
