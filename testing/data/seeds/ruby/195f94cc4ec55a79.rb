      STDOUT.external_encoding.should == nil
      STDOUT.internal_encoding.should == nil

      begin
        STDOUT.set_encoding(Encoding::US_ASCII, Encoding::ISO_8859_1)
      ensure
        STDOUT.set_encoding(nil, nil)
      end

      STDOUT.external_encoding.should == nil
      STDOUT.internal_encoding.should == nil
