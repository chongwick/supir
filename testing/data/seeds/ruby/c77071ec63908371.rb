    str = "hello"
    -> { str['y'] = "bam" }.should.raise(IndexError)
    str.should == "hello"
