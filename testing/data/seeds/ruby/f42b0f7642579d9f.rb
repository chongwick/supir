    -> { exit(-1) }.should.raise(SystemExit) { |e|
      e.should_not.success?
    }
