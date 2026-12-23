    str = +'こにちわ'
    str.length

    str.force_encoding('BINARY').length.should == 12
