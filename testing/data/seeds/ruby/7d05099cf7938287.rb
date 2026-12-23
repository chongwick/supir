        o = Regexp.new("")
        o.instance_variable_set(:@ivar, :ivar)
        Marshal.dump(o).should == "\x04\bI/\x00\x00\a:\x06EF:\n@ivar:\tivar"
