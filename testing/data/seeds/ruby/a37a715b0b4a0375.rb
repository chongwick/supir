    a = "¿por qué?"
    a.gsub!(/([a-z\d]*)/, "*").should.equal?(a)
    a.should == "*¿** **é*?*"
