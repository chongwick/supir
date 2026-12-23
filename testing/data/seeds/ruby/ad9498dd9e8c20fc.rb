    s = "hola"
    (s == s.instance_exec { eval "self", binding }).should == true
