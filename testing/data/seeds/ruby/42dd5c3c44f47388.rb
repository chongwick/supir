    "  hello  "[1...-1].rstrip.should == " hello"
    "  hello world  "[1...-1].rstrip.should == " hello world"
    "  hello world \n\r\t\n\v\r"[1...-1].rstrip.should == " hello world"
    " こにちわ  "[1...-1].rstrip.should == "こにちわ"
