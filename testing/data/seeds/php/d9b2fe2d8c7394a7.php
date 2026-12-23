<?php
foreach (["\u{4FF1}\u{20089}", "\u{20089}\u{4FF1}", "\u{20089}\u{301}"] as $u) {
	$s = mb_convert_encoding($u, 'ISO-2022-JP-2004', 'UTF-8');
	$cut = mb_strcut($s, 0, strlen($s), 'ISO-2022-JP-2004');
	echo bin2hex($cut), ' ', var_export($cut === $s, true), ' ', bin2hex(mb_convert_encoding($cut, 'UTF-8', 'ISO-2022-JP-2004')), "\n";
}
?>
