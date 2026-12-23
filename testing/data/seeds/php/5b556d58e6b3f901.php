<?php
function test($a) { 
    var_dump(+$a);
}   
    
try {
    test('foo');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}   
?>
