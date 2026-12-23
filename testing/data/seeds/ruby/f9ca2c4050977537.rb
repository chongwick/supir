    a = [2, 3, 5, 1, 4]
    a.sort {  1 }.should.instance_of?(Array)
    a.sort {  0 }.should.instance_of?(Array)
    a.sort { -1 }.should.instance_of?(Array)
