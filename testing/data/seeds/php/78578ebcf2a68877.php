<?php

var_dump(array_pad(['foo' => 'bar'], -1*1024*1024, (string)time()));

?>
