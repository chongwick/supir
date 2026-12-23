<?php

function foo() {
    var_dump($http_response_header);
}

class C {
    public function bar() {
        var_dump($http_response_header);
    }
}

?>
