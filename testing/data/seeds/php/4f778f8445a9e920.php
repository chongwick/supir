<?php
$deep = 'x';
for ($i = 0; $i < 30000; $i++) {
    $deep = [$deep];
}

/* Two nested arrays, so the second must not be visited after the first throws. */
foreach ([[$deep], [$deep, $deep]] as $input) {
    try {
        mb_check_encoding($input, 'UTF-8');
    } catch (Error $e) {
        echo $e->getMessage(), "\n";
        var_dump($e->getPrevious());
    }
    try {
        mb_convert_encoding($input, 'UTF-8', 'ISO-8859-1');
    } catch (Error $e) {
        echo $e->getMessage(), "\n";
        var_dump($e->getPrevious());
    }
}

unset($input, $e);
while (is_array($deep)) {
    $deep = $deep[0];
}
?>
