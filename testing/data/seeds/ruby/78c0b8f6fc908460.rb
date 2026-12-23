    name = "\u{2603 26a1}"
    assert_raise_with_message(Ractor::IsolationError, /\(#{name}\)/) do
      eval("#{name} = nil; Ractor.shareable_proc{#{name} = nil}")
    end

    assert_raise_with_message(Ractor::IsolationError, /\'#{name}\'/) do
      eval("#{name} = []; Ractor.shareable_proc{#{name}}")
    end

    obj = Object.new
    def obj.foo(*) Ractor.shareable_proc{super} end
    assert_raise_with_message(Ractor::IsolationError, /cannot make a shareable Proc because it can refer to an unshareable instance of Array/) do
      obj.foo(*[])
    end
