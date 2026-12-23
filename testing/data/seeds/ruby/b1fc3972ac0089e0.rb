    assert_valid_syntax('def foo = puts "Hello"')
    assert_valid_syntax('def foo() = puts "Hello"')
    assert_valid_syntax('def foo(x) = puts x')
    assert_valid_syntax('def obj.foo = puts "Hello"')
    assert_valid_syntax('def obj.foo() = puts "Hello"')
    assert_valid_syntax('def obj.foo(x) = puts x')
    k = Class.new do
      class_eval('def rescued(x) = raise "to be caught" rescue "instance #{x}"')
      class_eval('def self.rescued(x) = raise "to be caught" rescue "class #{x}"')
    end
    assert_equal("class ok", k.rescued("ok"))
    assert_equal("instance ok", k.new.rescued("ok"))

    assert_valid_syntax('private def foo = puts "Hello"')
    assert_valid_syntax('private def foo() = puts "Hello"')
    assert_valid_syntax('private def foo(x) = puts x')
    assert_valid_syntax('private def obj.foo = puts "Hello"')
    assert_valid_syntax('private def obj.foo() = puts "Hello"')
    assert_valid_syntax('private def obj.foo(x) = puts x')
