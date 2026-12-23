    ec = Encoding::Converter.new("utf-8", "iso-2022-jp")
    s = "\u{9999}"
    destination_bytesize = s.bytesize - 1
    ec.primitive_convert(s, "", 0, destination_bytesize).should == :destination_buffer_full

    s.should == ""
