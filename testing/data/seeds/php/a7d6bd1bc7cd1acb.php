<?php
foreach (['PCRE', 'Pcre', 'pCrE'] as $extension) {
    var_dump(ini_get_all($extension) === ini_get_all('pcre'));
    var_dump(ini_get_all($extension, true) === ini_get_all('pcre', true));
    var_dump(ini_get_all($extension, false) === ini_get_all('pcre', false));
}

var_dump(ini_get_all('REFLECTION'));
var_dump(ini_get_all('Reflection', false));

var_dump(ini_get_all('NoSuchExtension'));
var_dump(ini_get_all('NoSuchExtension', false));
?>
