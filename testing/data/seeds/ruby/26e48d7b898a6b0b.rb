    dynamic = %w(this string is frozen).join(' ')
    dynamic.instance_variable_set(:@a, 1)
    dynamic.freeze

    (-dynamic).should_not.equal?("this string is frozen".freeze)
    (-dynamic).should_not.equal?((-"this string is frozen").freeze)
    (-dynamic).should.equal?(-dynamic)
