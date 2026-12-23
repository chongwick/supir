    m = Module.new

    m.set_temporary_name("name")
    m.name.should == "name"

    m.set_temporary_name("Template['foo.rb']")
    m.name.should == "Template['foo.rb']"

    m.set_temporary_name("a::B")
    m.name.should == "a::B"

    m.set_temporary_name("A::b")
    m.name.should == "A::b"

    m.set_temporary_name("A::B::")
    m.name.should == "A::B::"

    m.set_temporary_name("A::::B")
    m.name.should == "A::::B"

    m.set_temporary_name("A=")
    m.name.should == "A="
