    assert_nothing_raised('#8846') do
      Class.new.prepend(Module.new)
    end
