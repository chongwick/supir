    t = Time.now
    t.asctime.should == t.strftime("%a %b %e %H:%M:%S %Y")
