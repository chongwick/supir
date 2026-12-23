    utf8_str = 'こにちわ' * 100
    utf8_str.length.should == 400
    utf8_str.encode(Encoding::UTF_32BE).length.should == 400
    utf8_str.encode(Encoding::SHIFT_JIS).length.should == 400
