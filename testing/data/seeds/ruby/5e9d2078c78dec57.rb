      default = "\n"
      str = "\n".dup.freeze
      $-0 = str
      $-0.should_not.equal?(str)
      $-0.should.frozen?
      $-0.should == default
