<?php

print "TESTING COMPARE\n";
$special_forms = array("-dev", "a1", "b1", "RC1", "rc1", "", "pl1");
$operators = array(
    "lt", "<",
    "le", "<=",
    "gt", ">",
    "ge", ">=",
    "eq", "=", "==",
    "ne", "<>", "!="
);
test("1", "2");
test("10", "2");
test("1.0", "1.1");
test("1.2", "1.0.1");
foreach ($special_forms as $f1) {
    foreach ($special_forms as $f2) {
    test("1.0$f1", "1.0$f2");
    }
}
test("1.2.", "1.2.");
test("1.2..", "1.2..");
test(".", ".");
test("dev", ".");
test(".", "dev");
test("1.2147483647", "1.2147483648");
test("1.4294967295", "1.4294967296");
test("1.9223372036854775807", "1.9223372036854775808");
test("1.18446744073709551615", "1.18446744073709551616");
test("1.99999999999999999999999999", "1.99999999999999999999999999");
test("1.99999999999999999999999999", "1.999999999999999999999999999");
test("1.99999999999999999999999998", "1.99999999999999999999999999");
test("1.0001", "1.001");
test("1.0001", "1.002");

print "TESTING OPERATORS\n";
foreach ($special_forms as $f1) {
    foreach ($special_forms as $f2) {
        foreach ($operators as $op) {
            $v1 = "1.0$f1";
            $v2 = "1.0$f2";
            $test = version_compare($v1, $v2, $op) ? "true" : "false";
            printf("%7s %2s %-7s : %s\n", $v1, $op, $v2, $test);
        }
    }
}

function test($v1, $v2) {
    $compare = version_compare($v1, $v2);
    switch ($compare) {
    case -1:
        print "$v1 < $v2\n";
        break;
    case 1:
        print "$v1 > $v2\n";
        break;
    case 0:
    default:
        print "$v1 = $v2\n";
        break;
    }
}

?>
