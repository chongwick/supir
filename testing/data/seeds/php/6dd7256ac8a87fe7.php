<?php
class I extends DateTimeZone
{
	private   int $var1;
	private       $var2 = 2;
	protected int $var3 = 3;
	protected     $var4;

	function __construct($tz)
	{
		parent::__construct($tz);
		$this->var1 = 1;
		$this->var4 = 4;
	}
}

$i = new I('Europe/Kyiv');
$s = serialize($i);
$u = unserialize($s);

var_dump($i, str_replace(chr(0), '!', $s), $u);
?>
