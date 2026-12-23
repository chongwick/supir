    File.fnmatch('ca[^t]', 'cat').should == false
    File.fnmatch('ca[^t]', 'cas').should == true
    File.fnmatch('ca[!t]', 'cat').should == false
