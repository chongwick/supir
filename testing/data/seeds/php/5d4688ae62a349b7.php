<?php
$domain = 'nonexistent.basic.dnstest.php.net';

var_dump(dns_get_record($domain, DNS_A));
var_dump(dns_get_record($domain, DNS_A, $authns, $addtl, true));
?>
