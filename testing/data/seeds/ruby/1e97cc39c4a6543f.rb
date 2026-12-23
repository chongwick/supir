      /[[:ascii:]]/.match("\u{80}").should == nil
      /[[:ascii:]]/.match("\u{9898}").should == nil
