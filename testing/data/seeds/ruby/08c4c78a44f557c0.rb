    m = Module.new
    r = nil
    c = Class.new { r = prepend m }
    r.should == c
