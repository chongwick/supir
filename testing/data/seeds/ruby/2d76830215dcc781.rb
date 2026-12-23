        n = 0b101001101; i = 2; len = 4
        n[i, len].should == (n >> i) & ((1 << len) - 1)
