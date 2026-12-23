<?php
namespace Reproduce;

class Entry
{
    public static function chr(int $ord, string $encoding = 'UTF-8'): string
    {
        if ($encoding === 'UCS-4BE') {
            return pack('N', $ord);
        }

        return mb_convert_encoding(self::chr($ord, 'UCS-4BE'), $encoding, 'UCS-4BE');
    }
}

var_dump(bin2hex(Entry::chr(0x1F35E)));
?>
