<?php
var_dump(getmxrr('basic.dnstest.php.net', $hosts, $weights));
var_dump($hosts, $weights);

var_dump(getmxrr('www.basic.dnstest.php.net', $hosts, $weights));
var_dump($hosts, $weights);
?>
