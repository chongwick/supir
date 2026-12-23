<?php
echo "*** Testing class_uses() : basic ***\n";


trait foo { }
class bar { use foo; }

var_dump(class_uses(new bar));
var_dump(class_uses('bar'));


?>
