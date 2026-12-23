    m = Module.new
    r = nil
    c = Class.new { r = include m }
    r.should == c
