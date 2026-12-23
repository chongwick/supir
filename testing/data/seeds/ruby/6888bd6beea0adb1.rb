        system_file = '/etc/passwd'
        File.owned?(system_file).should == false
