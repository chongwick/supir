      /(?ix:foo)(?m:bar)/.to_s.should == "(?-mix:(?ix:foo)(?m:bar))"
      /(?ix:foo)bar/m.to_s.should == "(?m-ix:(?ix:foo)bar)"
