<?php
$auth = array();
$res = dns_get_record('php.net', DNS_MX, $auth);
// only check $auth if dns_get_record is successful
var_dump(!empty($res) && empty($auth));
?>
