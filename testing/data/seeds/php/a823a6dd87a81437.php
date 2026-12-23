<?php

trait DemoTrait {
    public const T = 'T';
}

class UsesTrait {
    use DemoTrait;

    #[\Override]
    public const T = 'T';
}

echo "Done";

?>
