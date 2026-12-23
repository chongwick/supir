    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    exception = nil
    -> {
      ec.convert("\u{9899}")
    }.should.raise(Encoding::UndefinedConversionError) { |e|
      exception = e
    }
    ec.last_error.should.instance_of?(Encoding::UndefinedConversionError)
    ec.last_error.message.should == exception.message
    ec.last_error.message.should.include? "from UTF-8 to ISO-8859-1"
