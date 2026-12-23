    str = "é"
    str.dup.force_encoding('utf-16le').should_not == str.encode('utf-16le')
