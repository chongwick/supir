    str = [0xD0].pack('C').force_encoding('utf-8')
    str.valid_encoding?.should == false
    str << [0xBF].pack('C').force_encoding('utf-8')
    str.valid_encoding?.should == true
