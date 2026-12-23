    data = "\x04\bu:\tTime\r\fM\x1C\xC0\x00\x00\xD0\xBE".dup.force_encoding Encoding::UTF_8
    t = Marshal.load(data)
    t.to_s.should == "2013-04-08 12:47:45 UTC"
