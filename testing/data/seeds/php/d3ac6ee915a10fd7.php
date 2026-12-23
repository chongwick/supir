<?php
class B {
    public function __construct(
        public $throw,
    ) { }
    public function __get($name) {
        return $this->throw === '1' ? 'str' : 1;
    }
    public function __destruct() {
        if ($this->throw === '1') {
            throw new Exception(__METHOD__);
        }
    }
}

$tests = [
    '0',
    '1',
];

foreach ($tests as $test) {
    // Second iteration exits, and free op1 throws
    var_dump((new B($test))->b);
}
?>
