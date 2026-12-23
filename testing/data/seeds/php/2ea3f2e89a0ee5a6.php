<?php
echo "*** Testing get_class_methods() : usage variations ***\n";

class caseSensitivityTest {
    function MyMeThOd() {}
}

var_dump( get_class_methods('CasesensitivitytesT') );

echo "Done";
?>
