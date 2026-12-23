    h = { 0 => false, a: 1 }
    h.dig(:a).should == 1
    h.dig(0).should == false
    h.dig(1).should == nil
