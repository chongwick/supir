<?php
echo "*** Testing method_exists() : variation ***\n";

Class caseSensitivityTest {
    public function myMethod() {}
}

var_dump(method_exists(new casesensitivitytest, 'myMetHOD'));
var_dump(method_exists('casesensiTivitytest', 'myMetHOD'));

echo "Done";
?>
