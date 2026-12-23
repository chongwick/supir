<?php
echo "*** Testing log1p() : basic functionality ***\n";

$values = array(23,
                -23,
                2.345e1,
                -2.345e1,
                0x17,
                027,
                "23",
                "23.45",
                "2.345e1",
                true,
                false);

echo "\n LOG1p tests\n";

foreach($values as $value) {
    echo "\n-- log1p $value --\n";
    var_dump(log1p($value));
};


?>
