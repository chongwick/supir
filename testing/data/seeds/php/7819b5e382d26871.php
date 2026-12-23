<?php

function generator() {
  yield 1;
  throw new Exception('Iterator failed');
}

var_dump(iterator_count(generator()));

?>
