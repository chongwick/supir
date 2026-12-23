<?php
function foo() {
    // Eliminating this does have a small side effect of not showing & for $a when var_dumping static variables
    static $a = 42;
    var_dump((new ReflectionFunction(__FUNCTION__))->getStaticVariables());
}
foo();
?>
