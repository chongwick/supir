      -> { Hash.new(unknown: true) }.should complain(
        Regexp.new(Regexp.escape("Calling Hash.new with keyword arguments is deprecated and will be removed in Ruby 3.4; use Hash.new({ key: value }) instead"))
      )

      -> { Hash.new(1, unknown: true) }.should.raise(ArgumentError)
      -> { Hash.new(unknown: true) { 0 } }.should.raise(ArgumentError)

      Hash.new({ unknown: true }).default.should == { unknown: true }
