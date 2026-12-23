<?php
var_dump(getmxrr('multimx.basic.dnstest.php.net', $hosts, $weights));
$records = array_combine($hosts, $weights);
asort($records);
var_dump($records);
?>
