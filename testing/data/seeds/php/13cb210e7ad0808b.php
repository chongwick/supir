<?php

trait DemoTrait {
    #[\Override]
    public const C = 'Changed';
}

interface IFace {
    public const C = 'C';
}

class UsesTrait implements IFace {
    use DemoTrait;
}

echo "Done";

?>
