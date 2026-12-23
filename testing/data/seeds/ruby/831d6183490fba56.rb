      defined_returned = false
      catch(:out) {
        # NOTE: defined? behaves differently if it is called in a void context, see below
        defined?(throw(:out, 42).foo).should == :unreachable
        defined_returned = true
      }.should == 42
      defined_returned.should == false
