    (0..2).overlap?(..-1).should == false
    (0..2).overlap?(3..).should == false

    (..-1).overlap?(0..2).should == false
    (3..).overlap?(0..2).should == false

    (..0).overlap?(10..).should == false
