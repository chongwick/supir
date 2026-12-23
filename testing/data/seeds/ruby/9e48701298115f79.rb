    str = "\u{333}"
    str.encode('utf-8').getbyte(0).should_not == str.encode('utf-16le').getbyte(0)
