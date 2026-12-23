<?php
#[AllowDynamicProperties]
class B {
    public function __construct($init) {
        if ($init) {
            $this->b = $init;
        }
    }
}

$tests = [
    new B(1),
    new B(0),
];

set_error_handler(function ($_, $errstr) {
    throw new \Exception($errstr);
});

foreach ($tests as $obj) {
    var_dump($obj->b);
}
?>
