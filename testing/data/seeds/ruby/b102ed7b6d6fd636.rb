    ec = Encoding::Converter.new("EUC-JP", "ISO-8859-1")
    ec.primitive_convert(+"\xA1", +'').should == :incomplete_input
    begin
      ec.convert("\xA1")
    rescue Encoding::InvalidByteSequenceError => e
      e.incomplete_input?.should == true
    end
