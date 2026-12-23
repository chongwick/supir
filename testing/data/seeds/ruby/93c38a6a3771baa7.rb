    upcase = proc { |s| s.upcase }
    succ = proc { |s| s.succ }

    (succ << upcase).call('Ruby').should == "RUBZ"
