    a = []
    i = 0
    a << i until (i+=1) >= 3
    a.should == [1, 2]
