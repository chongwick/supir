    -> { exit 42 }.should.raise(SystemExit) { |e|
      e.status.should == 42
    }
