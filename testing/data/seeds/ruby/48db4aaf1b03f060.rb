    r = +""
    s = +"hello world"
    s.each_byte do |c|
      r << c
      s.insert(0, "<>") if r.size < 3
    end
    r.should == "h><>hello world"

    r = +""
    s = +"hello world"
    s.each_byte { |c| s.slice!(-1); r << c }
    r.should == "hello "

    r = +""
    s = +"hello world"
    s.each_byte { |c| s.slice!(0); r << c }
    r.should == "hlowrd"

    r = +""
    s = +"hello world"
    s.each_byte { |c| s.slice!(0..-1); r << c }
    r.should == "h"
