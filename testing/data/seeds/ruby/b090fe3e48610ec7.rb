    a = [2, 3, 5, 1, 4]
    a.sort_by!{  1 }
    a.should.instance_of?(Array)
    a.sort_by!{  0 }
    a.should.instance_of?(Array)
    a.sort_by!{ -1 }
    a.should.instance_of?(Array)
