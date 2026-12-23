<?php
$domain = 'txt1.basic.dnstest.php.net';

$result = dns_get_record($domain, DNS_TXT);
var_dump($result);
?>
