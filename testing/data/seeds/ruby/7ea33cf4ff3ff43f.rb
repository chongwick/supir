    -> { Float("foo") }.should.raise(ArgumentError) { |e|
      e.message.should == 'invalid value for Float(): "foo"'
    }
