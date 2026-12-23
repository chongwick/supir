    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert("\u{9876}","").should == :undefined_conversion
    ec.primitive_errinfo.should ==
      [:undefined_conversion, "UTF-8", "ISO-8859-1", "\xE9\xA1\xB6", ""]
