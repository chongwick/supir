    body = proc { :foo }
    proc(&body).hash.should == proc(&body).hash
