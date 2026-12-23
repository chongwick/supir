<?php
function test() {
  $obj = new stdClass;
  $obj->$b = ~$b = $a='';
  $obj->$a--;
}
?>
DONE
