<?php
class I extends DateTimeImmutable
{
	private   int $var1 = 1;
	private       $var2 = 0;
	protected int $var3 = 3;
	protected     $var4;

	function __construct()
	{
		parent::__construct();
		$this->var2 = 2;
		$this->var4 = 4;
	}
}

$s = 'O:1:"I":7:{s:4:"date";s:26:"2023-03-09 17:03:11.123456";s:13:"timezone_type";i:3;s:8:"timezone";s:3:"UTC";s:7:"!I!var1";i:1;s:7:"!I!var2";i:2;s:7:"!*!var3";i:3;s:7:"!*!var4";i:4;}';
$u = unserialize(str_replace('!', chr(0), $s));
var_dump($s, $u);

// this one has the class names for the private properties changed to something non-existing
$s = 'O:1:"I":7:{s:4:"date";s:26:"2023-03-09 17:03:11.123456";s:13:"timezone_type";i:3;s:8:"timezone";s:3:"UTC";s:7:"!J!var1";i:1;s:7:"!K!var2";i:2;s:7:"!*!var3";i:3;s:7:"!*!var4";i:4;}';
$u = unserialize(str_replace('!', chr(0), $s));
var_dump($s, $u);

?>
