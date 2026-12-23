<?php

$array = SplFixedArray::fromArray([0, 1]);

foreach ($array as $value1) {
  foreach ($array as $value2) {
    echo "$value1 $value2\n";
  }
}

?>
