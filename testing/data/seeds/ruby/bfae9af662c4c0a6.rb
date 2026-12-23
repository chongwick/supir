    assert_instance_of Regexp, /re#{'ge'}xp/
    assert_equal(/regexp/, /re#{'ge'}xp/)

    # [ruby-core:32682]
    eval('/[#{"\x80"}]/')
