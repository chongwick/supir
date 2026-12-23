<?php

interface IFace {
    public const I = 'I';
}

new class () implements IFace {
    #[\Override]
    public const I = 'Changed';
};

echo "Done";

?>
