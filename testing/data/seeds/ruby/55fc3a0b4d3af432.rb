    s = "hola"
    (s == s.instance_exec { self }).should == true
