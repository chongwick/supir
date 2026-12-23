<?php
set_error_handler(function ($errno, $errstr, $errfile, $errline) {
    echo "$errstr on line $errline\n";
});
class Q {
    public $pu = 0;
    function run() {
        for ($i = 0; $i < 2; $i++) {
            $this->pu--;
        }
    }
    function inc() {
        for ($i = 0; $i < 2; $i++) {
            $this->pu++;
        }
    }
}
class S extends Q {
    public $pu = 'u';
    function run() {
        parent::run();
    }
}
class B extends Q {
    public $pu = true;
    function run() {
        parent::run();
    }
}
class A extends Q {
    public $pu = [];
    function run() {
        parent::run();
    }
}
$objs = [new Q, new S, new B, new A];
for ($k = 0; $k < 4; $k++) {
    foreach ($objs as $o) {
        try {
            $o->run();
        } catch (TypeError $e) {
            echo $e->getMessage(), " on line ", $e->getLine(), "\n";
        }
        try {
            $o->inc();
        } catch (TypeError $e) {
            echo $e->getMessage(), " on line ", $e->getLine(), "\n";
        }
    }
}
var_dump($objs[0]->pu, $objs[1]->pu, $objs[2]->pu, $objs[3]->pu);
?>
