    assert_raise(TypeError) do
      self.class.const_defined?('User::USER::Foo')
    end
