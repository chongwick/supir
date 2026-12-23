    f = proc { |x| x * x }
    g = proc { |x| x + x }

    (f << g).call(2).should == 16
    (g << f).call(2).should == 8
