    m = Module.new
    m.module_eval <<~DOC
      class Foo < Struct.new(:a); end
    DOC

    m::Foo.new("").to_s.should == '#<struct a="">'
