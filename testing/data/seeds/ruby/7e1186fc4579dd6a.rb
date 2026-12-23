      default = "\n"
      str = "\n".dup.freeze
      $/ = str
      $/.should_not.equal?(str)
      $/.should.frozen?
      $/.should == default
