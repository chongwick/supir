    ec = Encoding::Converter.new("utf-8", "iso-2022-jp")
    ec.primitive_convert("\u{9999}", "", 0, 0, partial_input: false).should == :destination_buffer_full
    ec.primitive_errinfo.should == [:destination_buffer_full, nil, nil, nil, nil]
