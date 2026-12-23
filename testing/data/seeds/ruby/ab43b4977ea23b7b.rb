    str = "hello"

    -> { str[20] = "bam" }.should.raise(IndexError)
    str.should == "hello"

    -> { str[-20] = "bam" }.should.raise(IndexError)
    str.should == "hello"

    -> { ""[-1] = "bam" }.should.raise(IndexError)
