    ec = Encoding::Converter.new("utf-8", "iso-2022-jp")
    ec.primitive_convert(+"\u{9999}", +"", 0, 0, partial_input: false) \
      .should == :destination_buffer_full
    ec.last_error.should == nil
