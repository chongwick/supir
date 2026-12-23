<?php
class Logger {
    public function info($msg) {
        echo $msg;
    }
}

class B
{
    const LOG_LEVEL = 'Info';
    public function test()
    {
        $logger = new \Logger();
        $logger->{self::LOG_LEVEL}('test');
    }
}

$b = new B;
$b->test();
?>
