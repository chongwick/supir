<?php
class foo {
    function cb($param) {
        var_dump($param);
        return "yes!";
    }
}

try {
    var_dump(preg_replace('', array(), ''));
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(preg_replace_callback("/(ab)(cd)(e)/", array(new foo(), "cb"), 'abcde'));
?>
