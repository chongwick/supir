<?php

class C {
    public $c;
    public function __construct() {
        $this->c = $this;
    }
}
register_shutdown_function(function() {
    new C;
});

while (true) {
    new C;
}

?>
