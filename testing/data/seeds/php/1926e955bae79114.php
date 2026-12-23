<?php
/* 100000 variables, under 1 MB of input: the name/value tables fit, but
 * registering every variable does not. */
$query = '';
for ($i = 0; $i < 100000; $i++) {
    $query .= ($i ? '&' : '') . "k$i=v";
}

mb_parse_str($query, $result);

echo "not reached\n";
?>
