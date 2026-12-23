    ec = Encoding::Converter.new("ascii", "utf-8")
    ec.primitive_convert(+"\xfffffffff", +'').should == :invalid_byte_sequence
    begin
      ec.convert("\xfffffffff")
    rescue Encoding::InvalidByteSequenceError => e
      e.incomplete_input?.should == false
    end
