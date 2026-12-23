<?php
  $array = array(array(7,8,9),1,2,3,array(4,5,6));
$arrayIterator = new ArrayIterator($array);

try {
  $limitIterator = new LimitIterator($arrayIterator, -1);
} catch (\ValueError $e){
  echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
  $limitIterator = new LimitIterator($arrayIterator, 0, -2);
} catch (\ValueError $e){
  echo $e::class, ': ', $e->getMessage(), "\n";
}

$limitIterator = new LimitIterator($arrayIterator, 0, -1);

?>
