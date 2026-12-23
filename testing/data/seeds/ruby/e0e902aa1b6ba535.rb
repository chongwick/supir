    /(?<nil>.)/ =~ "a"
    assert_not_include(local_variables, :nil, "[ruby-dev:32675]")

    def (obj = Object.new).test(s, nil: :ng)
      /(?<nil>.)/ =~ s
      binding.local_variable_get(:nil)
    end
    assert_equal("b", obj.test("b"))

    tap do |nil: :ng|
      /(?<nil>.)/ =~ "c"
      assert_equal("c", binding.local_variable_get(:nil))
    end

    /(?<__ENCODING__>.)/ =~ "a"
    assert_not_include(local_variables, :__ENCODING__)

    def (obj = Object.new).test(s, __ENCODING__: :ng)
      /(?<__ENCODING__>.)/ =~ s
      binding.local_variable_get(:__ENCODING__)
    end
    assert_equal("b", obj.test("b"))

    tap do |__ENCODING__: :ng|
      /(?<__ENCODING__>.)/ =~ "c"
      assert_equal("c", binding.local_variable_get(:__ENCODING__))
    end
