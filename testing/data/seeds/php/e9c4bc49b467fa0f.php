<?php
class MySplFileInfo extends SplFileInfo {
    public function __construct(string $filename) {}
}

$sfi = new MySplFileInfo("foo");
clone $sfi;
?>
