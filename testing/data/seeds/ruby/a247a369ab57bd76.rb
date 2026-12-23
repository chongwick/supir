        a = 10
        a ||= 20 rescue 30

        a.should == 10
