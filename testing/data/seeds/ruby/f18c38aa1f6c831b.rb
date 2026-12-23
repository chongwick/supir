    assert_empty eval(<<~'RUBY')
        # encoding: us-ascii
        /(?<\u3042>x)/ =~ "x"
        binding.local_variables
    RUBY
