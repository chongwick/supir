    case "hello"
    when /abc/; false
    when /^hell/; true
    end.should == true
