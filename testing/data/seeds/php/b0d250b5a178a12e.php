<?php
$domain = 'basic.dnstest.php.net';

$result = dns_get_record($domain, DNS_MX);
var_dump($result);
?>
