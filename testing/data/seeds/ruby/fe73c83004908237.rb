    File.fnmatch('c{at,ub}s', 'cats').should == false
    File.fnmatch('c{at,ub}s', 'c{at,ub}s').should == true
