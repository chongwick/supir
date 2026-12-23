    "  hello  "[1...-1].lstrip.should == "hello "
    "  hello world  "[1...-1].lstrip.should == "hello world "
    "\n\r\t\n\v\r hello world  "[1...-1].lstrip.should == "hello world "
    "   こにちわ "[1...-1].lstrip.should == "こにちわ"
