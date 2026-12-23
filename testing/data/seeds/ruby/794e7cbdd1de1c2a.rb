    c = Class.new
    c.class_eval <<~DOC
      class Foo < Struct.new(:a); end
    DOC

    c::Foo.new("").to_s.should == '#<struct a="">'
