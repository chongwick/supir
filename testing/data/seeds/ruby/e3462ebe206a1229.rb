    s = "hello"
    a = s.method(:size)
    b = s.method(:length)
    (a == b).should == true
