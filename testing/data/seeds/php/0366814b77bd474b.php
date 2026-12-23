<?php
declare(ticks=1);

class TrampolineTest {
    public function __call(string $name, array $arguments) {
        echo 'Trampoline for ', $name, PHP_EOL;
        var_dump($arguments);
    }
}
$o = new TrampolineTest();
$callback = [$o, 'trampoline'];

register_tick_function($callback, "arg1", "arg2");

echo "Tick function should run\n";

unregister_tick_function($callback);

echo "Tick function should be removed and not run\n";
$o->notTickTrampoline("not in tick");

?>
