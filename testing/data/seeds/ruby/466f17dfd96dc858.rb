    ec = Encoding::Converter.new("utf-8", "iso-2022-jp")
    source = "\u{9999}"
    destination_bytesize = source.bytesize - 1
    ec.primitive_convert(source, "", 0, destination_bytesize) \
      .should == :destination_buffer_full
    source.should == ""
