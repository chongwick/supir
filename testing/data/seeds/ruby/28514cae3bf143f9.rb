    -> { exit 0 }.should.raise(SystemExit) { |e|
      e.should.success?
    }
