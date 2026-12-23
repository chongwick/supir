    obj = Object.new
    obj.should_receive(:=~).and_return(true)
    (obj !~ :foo).should == false
