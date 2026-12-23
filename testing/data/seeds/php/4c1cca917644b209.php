<?php
$domains = array(
    'mx1.tests.php.net.',
    'mx2.tests.php.net.',
    'qa.php.net.',
);
foreach ($domains as $domain) {
    $result = getmxrr($domain, $hosts, $weights);
    echo "Result: " . ($result ? "true" : "false")
       . ", hosts: " . count( $hosts )
       . ", weights: " . count( $weights ) . "\n";
}
?>
