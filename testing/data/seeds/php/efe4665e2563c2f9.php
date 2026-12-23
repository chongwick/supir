<?php

trait DemoTrait {
    #[\Override]
    public const T = 'T';
}

class UsesTrait {
    use DemoTrait;
}

echo "Done";

?>
