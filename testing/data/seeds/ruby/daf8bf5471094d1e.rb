    str = +"a"
    str.valid_encoding?.should == true
    str << [0xDD].pack('C').force_encoding('utf-8')
    str.valid_encoding?.should == false
