<?php
class test {

  protected function __clone() {
  }
}

try {
  $obj = new test;
  $clone = clone $obj;
} catch (Throwable $e) {
  echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
