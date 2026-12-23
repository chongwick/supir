        obj = Regexp.new("hello")
        obj.instance_variable_set(:@regexp_ivar, [42])

        new_obj = Marshal.load("\x04\bI/\nhello\x00\a:\x06EF:\x11@regexp_ivar[\x06i/")
        new_obj.instance_variables.should == [:@regexp_ivar]
        new_obj.instance_variable_get(:@regexp_ivar).should == [42]
