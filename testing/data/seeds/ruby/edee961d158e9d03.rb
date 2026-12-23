      ivar = "@é".dup.force_encoding(Encoding::UTF_8).to_sym
      obj = Marshal.load("\x04\bo:\vObject\x06I:\b@\xC3\xA9\x06:\x06ETi\x06")
      obj.instance_variables.should == [ivar]
      obj.instance_variables[0].encoding.should == Encoding::UTF_8
      obj.instance_variable_get(ivar).should == 1
