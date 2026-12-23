    ec = Encoding::Converter.new("iso-8859-1", "Big5")
    exception = nil
    -> {
      ec.convert("\xE9") # é in ISO-8859-1
    }.should.raise(Encoding::UndefinedConversionError) { |e|
      exception = e
    }
    ec.last_error.should.instance_of?(Encoding::UndefinedConversionError)
    ec.last_error.message.should == exception.message
    ec.last_error.message.should.include? "from ISO-8859-1 to UTF-8 to Big5"
