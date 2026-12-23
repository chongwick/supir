    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    exception = nil
    -> {
      ec.convert("\xf1abcd")
    }.should.raise(Encoding::InvalidByteSequenceError) { |e|
      exception = e
    }
    ec.last_error.should.instance_of?(Encoding::InvalidByteSequenceError)
    ec.last_error.message.should == exception.message
