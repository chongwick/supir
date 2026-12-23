    assert_block do
      case 'abc'
        in ^(/a/)
        true
      end
    end

    assert_block do
      case {name: '2.6', released_at: Time.new(2018, 12, 25)}
        in {released_at: ^(Time.new(2010)..Time.new(2020))}
        true
      end
    end

    assert_block do
      case 0
      in ^(0+0)
        true
      end
    end

    assert_valid_syntax("1 in ^(1\n)")
