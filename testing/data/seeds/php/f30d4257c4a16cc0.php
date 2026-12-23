<?php

class InvalidSeekFilter extends php_user_filter
{
    public function filter($in, $out, &$consumed, bool $closing): int
    {
        return PSFS_PASS_ON;
    }
    
    public function onCreate(): bool
    {
        return true;
    }
    
    public function onClose(): void {}
    
    public function seek($offset): bool
    {
        return true;
    }
}

?>
